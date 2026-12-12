#!/usr/bin/env python3
"""Check executable workflow structure, rather than matching shell snippets."""
import json
from pathlib import Path
import re
import subprocess

ROOT = Path(__file__).resolve().parents[2]


def read_yaml(path):
    return json.loads(subprocess.check_output([
        'ruby', '-ryaml', '-rjson', '-e',
        'd = YAML.safe_load(File.read(ARGV[0]), aliases: true); d["on"] = d.delete(true) if d.key?(true); puts JSON.generate(d)', str(path)], text=True))


def validate(root=ROOT):
    errors = []
    workflows = {p.name: read_yaml(p) for p in (root / '.github/workflows').glob('*.y*ml')}
    for filename, workflow in workflows.items():
        triggers = workflow.get('on', {})
        if workflow.get('name') in ('Publish', 'Deliver', 'Promote', 'Roll back component') or any(
                event in triggers for event in ('workflow_run', 'repository_dispatch')):
            errors.append(f'{filename}: publishing and promotion belong on the VPS')
        for scope in (workflow, *workflow['jobs'].values()):
            permissions = scope.get('permissions', {})
            if permissions == 'write-all' or (isinstance(permissions, dict) and any(
                    permissions.get(key) == 'write' for key in ('packages', 'contents', 'id-token'))):
                errors.append(f'{filename}: release write permission is forbidden')
        for job_name, job in workflow.get('jobs', {}).items():
            if job.get('runs-on') != ['self-hosted', 'Linux', 'X64', 'prisma-folio-ci']:
                errors.append(f'{filename}/{job_name}: expected a VPS runner')
            if not job.get('timeout-minutes'):
                errors.append(f'{filename}/{job_name}: timeout is required')
            for step in job.get('steps', []):
                if str(step.get('with', {}).get('push', '')).lower() == 'true' or re.search(
                        r'\bdocker (?:push|buildx build[^\n]*--push)\b', step.get('run', '')):
                    errors.append(f'{filename}/{job_name}: image pushes belong on the VPS')
                action = step.get('uses', '')
                if action and not re.fullmatch(r'[\w./-]+@[0-9a-f]{40}', action):
                    errors.append(f'{filename}/{job_name}: action is not SHA pinned: {action}')
                if re.search(r'\[skip ci\]|\[ci skip\]|git push[^\n]*HEAD:main', step.get('run', '')):
                    errors.append(f'{filename}/{job_name}: bypasses checked promotion')
    ci = workflows['ci.yml']
    if set(ci['on']) != {'push', 'pull_request', 'workflow_dispatch'}:
        errors.append('Verify must accept pushes, PRs, and manual verification')
    if ci.get('permissions', {}).get('contents') != 'read' or ci.get('permissions', {}).get('actions') != 'read':
        errors.append('Verify must read source and ancestral verification evidence')
    for name, job in ci['jobs'].items():
        if any(value == 'write' for value in job.get('permissions', {}).values()):
            errors.append(f'Verify/{name}: verification must not receive write permission')
    planning_steps = ci['jobs']['changes']['steps']
    if not any('python3 .github/ci/check-workflows.py' in step.get('run', '') for step in planning_steps):
        errors.append('Planning must include workflow policy verification')
    gate = ci['jobs']['ci-result']
    if gate['if'] != "always() && (github.event_name != 'pull_request' || github.event.pull_request.head.repo.full_name == github.repository)" or gate.get('name') != 'CI result':
        errors.append('CI result must always report')
    if set(gate['needs']) != set(ci['jobs']) - {'ci-result'}:
        errors.append('CI result must depend on every verification job')
    return errors


if __name__ == '__main__':
    errors = validate()
    if errors:
        raise SystemExit('\n'.join(errors))
    print('Workflow contract passed')
