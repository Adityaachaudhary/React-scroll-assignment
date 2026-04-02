import React, { useRef, useCallback, useState, useEffect } from 'react';
import { Formik, Form } from 'formik';
import Sidebar from './components/Sidebar';
import FormField from './components/FormField';
import ShimmerLoader from './components/ShimmerLoader';
import useScrollSpy from './hooks/useScrollSpy';
import styles from './App.module.css';

const SECTION_IDS = ['section-a', 'section-b', 'section-c', 'section-d'];

const INITIAL_VALUES = {
  // Section A - Personal Info
  firstName: '',
  lastName: '',
  dateOfBirth: '',
  // Section B - Contact Details
  email: '',
  phone: '',
  address: '',
  // Section C - Professional Info
  jobTitle: '',
  company: '',
  experience: '',
  // Section D - Preferences
  preferredContact: '',
  newsletter: '',
  notes: '',
};

// Section metadata for rendering
const SECTIONS = [
  {
    id: 'section-a',
    title: 'Section A',
    subtitle: 'Personal Information',
    accent: '#c9a96e',
    fields: [
      { name: 'firstName', label: 'First Name', placeholder: 'e.g. Alexandra', validator: 'required' },
      { name: 'lastName', label: 'Last Name', placeholder: 'e.g. Morgan', validator: 'required' },
      { name: 'dateOfBirth', label: 'Date of Birth', placeholder: 'DD / MM / YYYY', validator: 'required', type: 'date' },
    ],
  },
  {
    id: 'section-b',
    title: 'Section B',
    subtitle: 'Contact Details',
    accent: '#6e9ac9',
    fields: [
      { name: 'email', label: 'Email Address', placeholder: 'you@example.com', validator: 'email' },
      { name: 'phone', label: 'Phone Number', placeholder: '+1 (555) 000-0000', validator: 'phone' },
      { name: 'address', label: 'Street Address', placeholder: '123 Main Street, City', validator: 'required' },
    ],
  },
  {
    id: 'section-c',
    title: 'Section C',
    subtitle: 'Professional Information',
    accent: '#9a6ec9',
    fields: [
      { name: 'jobTitle', label: 'Job Title', placeholder: 'e.g. Product Designer', validator: 'required' },
      { name: 'company', label: 'Company / Organisation', placeholder: 'e.g. Acme Corp', validator: 'required' },
      { name: 'experience', label: 'Years of Experience', placeholder: 'e.g. 5', validator: 'required' },
    ],
  },
  {
    id: 'section-d',
    title: 'Section D',
    subtitle: 'Preferences & Notes',
    accent: '#6ec9a0',
    fields: [
      { name: 'preferredContact', label: 'Preferred Contact Method', placeholder: 'e.g. Email, Phone, SMS', validator: 'required' },
      { name: 'newsletter', label: 'Newsletter Preference', placeholder: 'e.g. Weekly digest, Monthly roundup', validator: 'required' },
      { name: 'notes', label: 'Additional Notes', placeholder: "Anything else you'd like us to know...", validator: null, type: 'textarea' },
    ],
  },
];

function onFormComplete() {
  console.log('[onFormComplete] All fields valid — form complete!');
}

export default function App() {
  const scrollContainerRef = useRef(null);
  const activeSection = useScrollSpy(SECTION_IDS, scrollContainerRef);
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [showShimmer, setShowShimmer] = useState(false);
  const shimmerTimerRef = useRef(null);

  const triggerOnFormComplete = useCallback(() => {
    onFormComplete();
    setShowShimmer(true);
    if (shimmerTimerRef.current) clearTimeout(shimmerTimerRef.current);
    shimmerTimerRef.current = setTimeout(() => {
      setShowShimmer(false);
    }, 3000);
  }, []);

  useEffect(() => {
    return () => {
      if (shimmerTimerRef.current) clearTimeout(shimmerTimerRef.current);
    };
  }, []);

  return (
    <div className={styles.layout}>
      <Sidebar activeSection={activeSection} />

      <main className={styles.main} ref={scrollContainerRef}>
        <div className={styles.formHeader}>
          <div className={styles.formHeaderInner}>
            <p className={styles.formHeaderEyebrow}>Application Form</p>
            <h1 className={styles.formHeaderTitle}>Tell us about yourself</h1>
            <p className={styles.formHeaderDesc}>
              Complete all four sections below. Your progress is saved automatically.
            </p>
          </div>
        </div>

        <Formik
          initialValues={INITIAL_VALUES}
          onSubmit={() => {}} // handled manually
          validateOnChange={true}
          validateOnBlur={false}
          validateOnMount={false}
        >
          {({ values, errors, validateForm, isValid, submitCount }) => {
            // Auto-trigger: check if form is fully valid on every change after submitAttempted
            // We do this with a side effect using FormObserver pattern below
            return (
              <FormObserver
                values={values}
                errors={errors}
                submitAttempted={submitAttempted}
                triggerOnFormComplete={triggerOnFormComplete}
                validateForm={validateForm}
              >
                <Form className={styles.formBody} noValidate>
                  {SECTIONS.map((section) => (
                    <section
                      key={section.id}
                      id={section.id}
                      className={styles.formSection}
                    >
                      <div className={styles.sectionHeader}>
                        <div
                          className={styles.sectionAccent}
                          style={{ background: section.accent }}
                        />
                        <div>
                          <p
                            className={styles.sectionLabel}
                            style={{ color: section.accent }}
                          >
                            {section.title}
                          </p>
                          <h2 className={styles.sectionTitle}>{section.subtitle}</h2>
                        </div>
                      </div>

                      <div className={styles.fieldGrid}>
                        {section.fields.map((field) => (
                          <FormField
                            key={field.name}
                            name={field.name}
                            label={field.label}
                            placeholder={field.placeholder}
                            validator={field.validator}
                            type={field.type || 'text'}
                            submitAttempted={submitAttempted}
                          />
                        ))}
                      </div>
                    </section>
                  ))}

                  <div className={styles.submitRow}>
                    <button
                      type="button"
                      className={styles.submitBtn}
                      onClick={async () => {
                        setSubmitAttempted(true);
                        const errs = await validateForm();
                        const hasErrors = Object.keys(errs).length > 0;
                        if (!hasErrors) {
                          triggerOnFormComplete();
                        }
                      }}
                    >
                      <span className={styles.submitBtnText}>Submit Application</span>
                      <span className={styles.submitBtnIcon}>→</span>
                    </button>
                    <p className={styles.submitNote}>
                      By submitting, you agree to our Terms of Service.
                    </p>
                  </div>
                </Form>
              </FormObserver>
            );
          }}
        </Formik>
      </main>

      <ShimmerLoader visible={showShimmer} />
    </div>
  );
}

/**
 * FormObserver — wraps form children and watches values for auto-triggering
 * onFormComplete once form is valid after first submit attempt.
 */
function FormObserver({ children, values, submitAttempted, triggerOnFormComplete, validateForm }) {
  const prevValidRef = useRef(false);

  useEffect(() => {
    if (!submitAttempted) return;

    validateForm().then((errs) => {
      const isNowValid = Object.keys(errs).length === 0;
      if (isNowValid) {
        triggerOnFormComplete();
      }
      prevValidRef.current = isNowValid;
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [values, submitAttempted]);

  return children;
}
