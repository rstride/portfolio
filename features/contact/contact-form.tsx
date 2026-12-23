'use client';

import { type FormEvent, useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Send, ShieldCheck, AlertTriangle } from 'lucide-react';

import {
  contactServiceOptions,
  normalizeContactSource,
  serviceSlugFor,
  getContactFieldErrors,
  getContactServiceOption,
  hasContactFieldErrors,
  type ContactFieldErrors,
} from '@/features/contact/schema';

type Locale = 'fr' | 'en';
type ContactField =
  | 'name'
  | 'email'
  | 'service'
  | 'message'
  | 'company'
  | 'phone'
  | 'referrer'
  | 'source';
type RequiredContactField = keyof ContactFieldErrors;

type FormState = Record<ContactField, string>;

const initialState: FormState = {
  name: '',
  email: '',
  service: '',
  message: '',
  company: '',
  phone: '',
  referrer: '',
  source: '',
};

function isRequiredContactField(field: ContactField): field is RequiredContactField {
  return field === 'name' || field === 'email' || field === 'service' || field === 'message';
}

const copy = {
  fr: {
    panelTitle: 'Votre message',
    labels: {
      name: 'Nom ou équipe',
      email: 'Adresse e-mail',
      service: 'Type de demande',
      company: 'Organisation',
      phone: 'Téléphone',
      message: 'Message',
    },
    placeholders: {
      name: 'Nom, équipe ou organisation',
      email: 'vous@entreprise.com',
      message: 'Poste et équipe, enjeux techniques, ou objectif d’un audit ou d’une formation…',
    },
    options: {
      emptyService: 'Sélectionner un type de demande',
    },
    preselectedService: (service: string) =>
      `Demande présélectionnée : ${service}. Vous pouvez modifier ce choix.`,
    submit: 'Envoyer le message',
    pending: 'Envoi en cours…',
    pendingLabel: 'Envoi du message en cours',
    success: 'Votre message a bien été envoyé. Je vous répondrai par e-mail.',
    failure: 'Le message n’a pas pu être envoyé. Réessayez plus tard.',
    networkFailure:
      'Connexion interrompue. Réessayez ou écrivez directement à contact@rstride.fr.',
    trustNote: 'Réponse directe par e-mail. N’envoyez pas de secrets via ce formulaire.',
    privacyHref: '/privacy',
    privacyLabel: 'Confidentialité',
  },
  en: {
    panelTitle: 'Your message',
    labels: {
      name: 'Name or team',
      email: 'Email address',
      service: 'Request type',
      company: 'Organization',
      phone: 'Phone',
      message: 'Message',
    },
    placeholders: {
      name: 'Name, team, or organization',
      email: 'you@company.com',
      message: 'Role and team, technical challenges, or the goal of an audit or training session…',
    },
    options: {
      emptyService: 'Select a request type',
    },
    preselectedService: (service: string) =>
      `Preselected request: ${service}. You can change this.`,
    submit: 'Send message',
    pending: 'Sending…',
    pendingLabel: 'Sending message',
    success: 'Your message has been sent. I’ll reply by email.',
    failure: 'Your message could not be sent. Please try again later.',
    networkFailure:
      'Connection interrupted. Try again or email contact@rstride.fr directly.',
    trustNote: 'Direct reply by email. Do not send secrets through this form.',
    privacyHref: '/en/privacy',
    privacyLabel: 'Privacy',
  },
} satisfies Record<Locale, {
  panelTitle: string;
  labels: Record<Exclude<ContactField, 'referrer' | 'source'>, string>;
  placeholders: {
    name: string;
    email: string;
    message: string;
  };
  options: {
    emptyService: string;
  };
  preselectedService: (service: string) => string;
  submit: string;
  pending: string;
  pendingLabel: string;
  success: string;
  failure: string;
  networkFailure: string;
  trustNote: string;
  privacyHref: string;
  privacyLabel: string;
}>;

export function ContactForm({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const searchParams = useSearchParams();
  const requestedService = getContactServiceOption(searchParams.get('service'), locale);
  const requestedSource = normalizeContactSource(searchParams.get('source')) ?? '';
  const formId = useId();
  const [preselectedService] = useState(requestedService);
  const [values, setValues] = useState<FormState>(() => ({
    ...initialState,
    service: requestedService ?? '',
    source: requestedSource,
  }));
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formMessage, setFormMessage] = useState<{ tone: 'success' | 'error'; text: string } | null>(null);
  const fieldRefs = useRef<Partial<Record<RequiredContactField, HTMLElement | null>>>({});

  useEffect(() => {
    function guard(event: Event) {
      if (isSubmitting || ([values.name, values.email, values.message, values.phone, values.company].some(Boolean)
        && !window.confirm(locale === 'fr'
          ? 'Changer de langue effacera le texte saisi. Continuer ?'
          : 'Switching languages will clear your typed details. Continue?'))) event.preventDefault();
    }
    window.addEventListener('contact-language-change', guard);
    return () => window.removeEventListener('contact-language-change', guard);
  }, [values, locale, isSubmitting]);

  function updateField(field: ContactField, value: string) {
    if (field === 'service') {
      const url = new URL(location.href);
      const slug = serviceSlugFor(value, locale);
      if (slug) url.searchParams.set('service', slug);
      else url.searchParams.delete('service');
      history.replaceState(null, '', url);
    }
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!isRequiredContactField(field) || !current[field]) {
        return current;
      }
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function focusFirstError(fieldErrors: ContactFieldErrors) {
    const firstField = (['name', 'email', 'service', 'message'] satisfies RequiredContactField[])
      .find((field) => fieldErrors[field]);

    if (firstField) {
      requestAnimationFrame(() => fieldRefs.current[firstField]?.focus());
    }
  }

  async function parseResponse(response: Response) {
    try {
      return (await response.json()) as {
        ok?: boolean;
        fieldErrors?: ContactFieldErrors;
        error?: string;
      };
    } catch {
      return {};
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormMessage(null);

    const clientErrors = getContactFieldErrors(values, locale);
    if (hasContactFieldErrors(clientErrors)) {
      setErrors(clientErrors);
      focusFirstError(clientErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...values, locale }),
      });

      const result = await parseResponse(response);

      if (!response.ok) {
        const fieldErrors = result.fieldErrors ?? {};
        setErrors(fieldErrors);
        if (hasContactFieldErrors(fieldErrors)) {
          focusFirstError(fieldErrors);
        }
        setFormMessage({
          tone: 'error',
          text: result.error || t.failure,
        });
        return;
      }

      setValues({ ...initialState, source: requestedSource });
      const url = new URL(location.href);
      url.searchParams.delete('service');
      history.replaceState(null, '', url);
      setErrors({});
      setFormMessage({
        tone: 'success',
        text: t.success,
      });
    } catch {
      setFormMessage({
        tone: 'error',
        text: t.networkFailure,
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const statusToneClass =
    formMessage?.tone === 'success'
      ? 'border-primary/30 bg-primary/10 text-primary'
      : 'border-error/30 bg-error/10 text-error';

  return (
    <div className="contact-panel bg-surface-container-low p-5 md:p-8 border border-outline-variant/20 relative tech-border">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary"></div>

      <h2 className="sr-only">{t.panelTitle}</h2>
      <form className="space-y-4" onSubmit={handleSubmit} noValidate>
        <input type="hidden" name="source" value={values.source} />
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.referrer}
          onChange={(event) => updateField('referrer', event.target.value)}
          className="hidden"
          aria-hidden="true"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field
            id={`${formId}-name`}
            label={t.labels.name}
            value={values.name}
            error={errors.name}
            placeholder={t.placeholders.name}
            required
            autoComplete="name"
            inputRef={(node) => {
              fieldRefs.current.name = node;
            }}
            onChange={(value) => updateField('name', value)}
          />
          <Field
            id={`${formId}-email`}
            label={t.labels.email}
            type="email"
            value={values.email}
            error={errors.email}
            placeholder={t.placeholders.email}
            required
            autoComplete="email"
            inputMode="email"
            inputRef={(node) => {
              fieldRefs.current.email = node;
            }}
            onChange={(value) => updateField('email', value)}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
          {preselectedService && values.service === preselectedService && (
            <div className="border border-secondary/30 bg-secondary/10 px-4 py-3 text-xs font-mono text-secondary">
              {t.preselectedService(preselectedService)}
            </div>
          )}
          <SelectField
            id={`${formId}-service`}
            label={t.labels.service}
            value={values.service}
            error={errors.service}
            emptyOption={t.options.emptyService}
            options={contactServiceOptions[locale]}
            required
            selectRef={(node) => {
              fieldRefs.current.service = node;
            }}
            onChange={(value) => updateField('service', value)}
          />
        </div>

        <TextAreaField
          id={`${formId}-message`}
          label={t.labels.message}
          value={values.message}
          error={errors.message}
          placeholder={t.placeholders.message}
          required
          textAreaRef={(node) => {
            fieldRefs.current.message = node;
          }}
          onChange={(value) => updateField('message', value)}
        />

        <details>
          <summary>{locale === 'fr' ? 'Organisation et téléphone (facultatif)' : 'Organization and phone (optional)'}</summary>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field
            id={`${formId}-company`}
            label={t.labels.company}
            value={values.company}
            autoComplete="organization"
            onChange={(value) => updateField('company', value)}
          />
          <Field
            id={`${formId}-phone`}
            label={t.labels.phone}
            value={values.phone}
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            onChange={(value) => updateField('phone', value)}
          />
        </div>

        </details>

        {formMessage && (
          <div
            aria-live="polite"
            role={formMessage.tone === 'success' ? 'status' : 'alert'}
            className={`flex items-center gap-3 border px-4 py-3 text-sm font-mono ${statusToneClass}`}
          >
            {formMessage.tone === 'success' ? <ShieldCheck className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
            <span>{formMessage.text}</span>
          </div>
        )}

        <p className="border border-outline-variant/20 bg-surface-container px-4 py-3 text-xs font-mono leading-relaxed text-on-surface-variant">
          {t.trustNote}{' '}
          <Link href={t.privacyHref} className="underline text-secondary hover:text-primary transition-colors">
            {t.privacyLabel}
          </Link>
        </p>

        <button
          type="submit"
          disabled={isSubmitting}
          className="cta-primary w-full flex text-sm px-8 py-4 gap-3 mt-8"
        >
          <Send className="w-4 h-4" />
          {isSubmitting && <span className="sr-only" role="status">{t.pendingLabel}</span>}
          {isSubmitting ? t.pending : t.submit}
        </button>
      </form>
    </div>
  );
}

function Field({
  id,
  label,
  value,
  error,
  placeholder,
  onChange,
  inputRef,
  type = 'text',
  required = false,
  autoComplete,
  inputMode,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  placeholder?: string;
  onChange: (value: string) => void;
  inputRef?: (node: HTMLInputElement | null) => void;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  inputMode?: 'email' | 'tel' | 'text';
}) {
  const errorId = `${id}-error`;

  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block">
        <span className="block text-sm text-on-surface">{label} {required && <span className="text-primary">*</span>}</span>
      </label>
      <input
        id={id}
        ref={inputRef}
        type={type}
        value={value}
        placeholder={placeholder}
        required={required}
        autoComplete={autoComplete}
        inputMode={inputMode}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => onChange(event.target.value)}
        className={`w-full bg-surface-container border px-4 py-3 font-mono text-sm text-on-surface focus:outline-none transition-colors ${error ? 'border-error/40 focus:border-error' : 'border-outline-variant/30 focus:border-primary'}`}
      />
      {error && <p id={errorId} className="text-xs text-error font-mono">{error}</p>}
    </div>
  );
}

function SelectField({
  id,
  label,
  value,
  error,
  emptyOption,
  options,
  onChange,
  selectRef,
  required = false,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  emptyOption: string;
  options: string[];
  onChange: (value: string) => void;
  selectRef?: (node: HTMLSelectElement | null) => void;
  required?: boolean;
}) {
  const errorId = `${id}-error`;

  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block">
        <span className="block text-sm text-on-surface">{label} {required && <span className="text-primary">*</span>}</span>
      </label>
      <select
        id={id}
        ref={selectRef}
        value={value}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => onChange(event.target.value)}
        className={`w-full bg-surface-container border px-4 py-3 font-mono text-sm text-on-surface focus:outline-none transition-colors appearance-auto ${error ? 'border-error/40 focus:border-error' : 'border-outline-variant/30 focus:border-primary'}`}
      >
        <option value="">{emptyOption}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error && <p id={errorId} className="text-xs text-error font-mono">{error}</p>}
    </div>
  );
}

function TextAreaField({
  id,
  label,
  value,
  error,
  placeholder,
  onChange,
  textAreaRef,
  required = false,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  placeholder?: string;
  onChange: (value: string) => void;
  textAreaRef?: (node: HTMLTextAreaElement | null) => void;
  required?: boolean;
}) {
  const errorId = `${id}-error`;

  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block">
        <span className="block text-sm text-on-surface">{label} {required && <span className="text-primary">*</span>}</span>
      </label>
      <textarea
        id={id}
        ref={textAreaRef}
        rows={6}
        value={value}
        placeholder={placeholder}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => onChange(event.target.value)}
        className={`w-full bg-surface-container border px-4 py-3 font-mono text-sm text-on-surface focus:outline-none transition-colors resize-none ${error ? 'border-error/40 focus:border-error' : 'border-outline-variant/30 focus:border-primary'}`}
      />
      {error && <p id={errorId} className="text-xs text-error font-mono">{error}</p>}
    </div>
  );
}
