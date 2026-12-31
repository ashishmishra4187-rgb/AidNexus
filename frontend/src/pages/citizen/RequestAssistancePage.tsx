import CitizenNav from '../../layouts/CitizenNav'
import { Link } from 'react-router-dom'
import { setup } from './RequestAssistancePage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function RequestAssistancePage() {
  useDemo(setup)
  return (
    <div className="bg-light-surface-ground text-light-on-surface font-body antialiased selection:bg-light-primary-container selection:text-light-on-primary-container">
      <div className="min-h-screen flex flex-col">
        <header className="sticky top-0 z-30 w-full bg-light-surface border-b border-light-outline-variant">
          <div className="max-w-5xl mx-auto px-md lg:px-xl h-header-h flex items-center justify-between gap-md">
            <div className="flex items-center gap-sm min-w-0">
              <Link
                aria-label="Back to Citizen home"
                className="inline-flex items-center gap-xs min-h-2xl px-xs rounded-md font-label text-label-md text-light-primary hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                to="/citizen-home"
              >
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                  arrow_back
                </span>
                <span data-design-text-token="label-md">Back</span>
              </Link>
              <span className="h-5 w-px bg-light-outline-variant" aria-hidden="true" />
              <Link
                className="inline-flex items-center gap-xs min-h-2xl px-xs rounded-md text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                aria-label="AidNexus home"
                to="/citizen-home"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 28 28"
                  fill="none"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <path
                    d="M14 2.5C9.30558 2.5 5.5 6.30558 5.5 11C5.5 16.95 14 25.5 14 25.5C14 25.5 22.5 16.95 22.5 11C22.5 6.30558 18.6944 2.5 14 2.5Z"
                    stroke="#102D40"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M11.5 11C11.5 9.61929 12.6193 8.5 14 8.5C15.3807 8.5 16.5 9.61929 16.5 11C16.5 12.3807 15.3807 13.5 14 13.5"
                    stroke="#006F66"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <circle cx="14" cy="11" r="1.5" fill="#006F66" />
                </svg>
                <span
                  className="font-headline text-title-lg text-light-on-surface tracking-tight"
                  data-design-text-token="title-lg"
                >
                  AidNexus
                </span>
              </Link>
            </div>
            <button
              type="button"
              aria-label="Open account menu for Asha Verma"
              className="inline-flex items-center justify-center min-h-2xl min-w-2xl px-sm gap-xs rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-light-primary text-body-lg" aria-hidden="true">
                account_circle
              </span>
              <span className="hidden sm:inline font-label text-label-md" data-design-text-token="label-md">
                Asha Verma
              </span>
            </button>
          </div>
        </header>
        <div
          id="sticky-resource-bar"
          className="sticky top-header-h z-20 w-full bg-light-primary-container border-b border-light-outline-variant"
        >
          <div className="max-w-5xl mx-auto px-md lg:px-xl py-sm flex items-center justify-between gap-sm">
            <div className="flex items-center gap-xs min-w-0">
              <span
                className="material-symbols-outlined text-body-lg text-light-primary shrink-0"
                aria-hidden="true"
              >
                water_drop
              </span>
              <span
                className="font-label text-label-md text-light-on-primary-container truncate"
                id="sticky-resource-name"
                data-design-text-token="label-md"
              >
                Drinking water
              </span>
            </div>
            <span
              className="font-body text-body-md text-light-on-primary-container shrink-0"
              id="sticky-resource-unit"
              data-design-text-token="body-md"
            >
              Measured in litres
            </span>
          </div>
        </div>
        <main className="flex-1 w-full max-w-5xl mx-auto px-md lg:px-xl pt-lg pb-3xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
            <div className="lg:col-span-7 flex flex-col gap-lg min-w-0">
              <section aria-label="Request progress" className="flex flex-col gap-sm">
                <div
                  className="grid grid-cols-3 gap-sm"
                  role="progressbar"
                  aria-valuenow={1}
                  aria-valuemin={1}
                  aria-valuemax={3}
                  aria-label="Step 1 of 3: Need"
                >
                  <div className="flex flex-col gap-xs">
                    <div className="h-1.5 w-full rounded-full bg-light-primary" />
                    <span
                      className="font-label text-label-sm text-light-primary"
                      data-design-text-token="label-sm"
                    >
                      Need
                    </span>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <div className="h-1.5 w-full rounded-full bg-light-outline-variant" />
                    <span
                      className="font-label text-label-sm text-light-on-surface-variant"
                      data-design-text-token="label-sm"
                    >
                      Location
                    </span>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <div className="h-1.5 w-full rounded-full bg-light-outline-variant" />
                    <span
                      className="font-label text-label-sm text-light-on-surface-variant"
                      data-design-text-token="label-sm"
                    >
                      Review
                    </span>
                  </div>
                </div>
                <div className="flex flex-col gap-xs pt-xs">
                  <span
                    className="font-label text-label-md text-light-on-surface-variant tabular-nums"
                    data-design-text-token="label-md"
                  >
                    Step 1 of 3
                  </span>
                  <h1
                    className="font-headline text-display-lg-mobile lg:text-headline-lg text-light-on-surface text-balance"
                    data-design-text-token="display-lg-mobile"
                  >
                    What do you need?
                  </h1>
                </div>
              </section>
              <div
                id="variant-resource-load-error"
                role="alert"
                hidden
                className="bg-critical-container border border-light-outline-variant rounded-md p-md flex flex-col sm:flex-row sm:items-center justify-between gap-md"
              >
                <div className="flex items-start gap-sm min-w-0">
                  <span
                    className="material-symbols-outlined text-body-lg text-on-critical-container mt-xs shrink-0"
                    aria-hidden="true"
                  >
                    error
                  </span>
                  <div className="flex flex-col gap-xs">
                    <p
                      className="font-label text-label-md text-on-critical-container"
                      data-design-text-token="label-md"
                    >
                      Could not load the resource list
                    </p>
                    <p
                      className="font-body text-body-md text-on-critical-container text-pretty"
                      data-design-text-token="body-md"
                    >
                      Your entered counts and notes are saved on this page.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  id="retry-resources-btn"
                  className="inline-flex items-center justify-center min-h-2xl px-md bg-light-surface text-light-on-surface rounded-md border border-light-outline-variant hover:bg-light-surface-ground font-label text-label-md shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  data-design-text-token="label-md"
                >
                  Retry
                </button>
              </div>
              <form
                id="request-step1-form"
                noValidate
                className="bg-light-surface border border-light-outline-variant rounded-md p-md sm:p-lg flex flex-col gap-lg"
              >
                <div className="flex flex-col gap-md">
                  <div className="relative flex flex-col gap-xs">
                    <label
                      htmlFor="resource-search"
                      className="font-label text-label-md text-light-on-surface"
                      data-design-text-token="label-md"
                    >
                      Resource needed
                    </label>
                    <div className="relative">
                      <span
                        className="material-symbols-outlined text-body-lg text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      >
                        search
                      </span>
                      <input
                        id="resource-search"
                        type="text"
                        role="combobox"
                        aria-autocomplete="list"
                        aria-expanded="false"
                        aria-controls="resource-listbox"
                        defaultValue="Drinking water"
                        placeholder="Search supplies, water, medicine..."
                        className="w-full min-h-2xl pl-10 pr-12 py-sm bg-light-surface text-light-on-surface border border-light-outline-variant rounded-md font-body text-body-lg focus:border-light-primary focus:ring-1 focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                      />
                      <button
                        type="button"
                        id="toggle-resource-list"
                        aria-label="Show resource options"
                        className="absolute right-0 top-0 min-h-2xl min-w-2xl inline-flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface rounded-r-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                      >
                        <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                          expand_more
                        </span>
                      </button>
                    </div>
                    <ul
                      id="resource-listbox"
                      role="listbox"
                      hidden
                      className="mt-xs bg-light-surface border border-light-outline-variant rounded-md divide-y divide-light-outline-variant overflow-hidden"
                    >
                      <li>
                        <button
                          type="button"
                          role="option"
                          aria-selected="true"
                          data-resource="Drinking water"
                          data-unit="litres"
                          data-singular="litre"
                          className="w-full text-left px-md min-h-2xl flex items-center justify-between gap-sm hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                        >
                          <span
                            className="font-body text-body-lg text-light-on-surface"
                            data-design-text-token="body-lg"
                          >
                            Drinking water
                          </span>
                          <span
                            className="font-body text-body-md text-light-on-surface-variant"
                            data-design-text-token="body-md"
                          >
                            litres
                          </span>
                        </button>
                      </li>
                      <li>
                        <button
                          type="button"
                          role="option"
                          aria-selected="false"
                          data-resource="Dry food rations"
                          data-unit="kg"
                          data-singular="kg"
                          className="w-full text-left px-md min-h-2xl flex items-center justify-between gap-sm hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                        >
                          <span
                            className="font-body text-body-lg text-light-on-surface"
                            data-design-text-token="body-lg"
                          >
                            Dry food rations
                          </span>
                          <span
                            className="font-body text-body-md text-light-on-surface-variant"
                            data-design-text-token="body-md"
                          >
                            kg
                          </span>
                        </button>
                      </li>
                      <li>
                        <button
                          type="button"
                          role="option"
                          aria-selected="false"
                          data-resource="Hygiene kits"
                          data-unit="kits"
                          data-singular="kit"
                          className="w-full text-left px-md min-h-2xl flex items-center justify-between gap-sm hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                        >
                          <span
                            className="font-body text-body-lg text-light-on-surface"
                            data-design-text-token="body-lg"
                          >
                            Hygiene kits
                          </span>
                          <span
                            className="font-body text-body-md text-light-on-surface-variant"
                            data-design-text-token="body-md"
                          >
                            kits
                          </span>
                        </button>
                      </li>
                      <li>
                        <button
                          type="button"
                          role="option"
                          aria-selected="false"
                          data-resource="Oral rehydration salts"
                          data-unit="packets"
                          data-singular="packet"
                          className="w-full text-left px-md min-h-2xl flex items-center justify-between gap-sm hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                        >
                          <span
                            className="font-body text-body-lg text-light-on-surface"
                            data-design-text-token="body-lg"
                          >
                            Oral rehydration salts
                          </span>
                          <span
                            className="font-body text-body-md text-light-on-surface-variant"
                            data-design-text-token="body-md"
                          >
                            packets
                          </span>
                        </button>
                      </li>
                    </ul>
                    <p
                      id="resource-error"
                      role="alert"
                      hidden
                      className="font-body text-body-md text-critical"
                      data-design-text-token="body-md"
                    >
                      Select a resource from the list.
                    </p>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label
                      htmlFor="resource-unit"
                      className="font-label text-label-md text-light-on-surface"
                      data-design-text-token="label-md"
                    >
                      Unit
                    </label>
                    <input
                      id="resource-unit"
                      type="text"
                      readOnly
                      defaultValue="litres"
                      aria-readonly="true"
                      className="w-full min-h-2xl px-md py-sm bg-light-surface-muted text-light-on-surface border border-light-outline-variant rounded-md font-body text-body-lg cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-md">
                  <div className="flex flex-col gap-xs">
                    <div className="flex flex-wrap items-baseline justify-between gap-xs">
                      <label
                        htmlFor="quantity-input"
                        className="font-label text-label-md text-light-on-surface"
                        data-design-text-token="label-md"
                      >
                        Quantity
                      </label>
                      <span
                        id="quantity-error"
                        role="alert"
                        hidden
                        className="font-label text-label-sm text-critical"
                        data-design-text-token="label-sm"
                      >
                        Enter at least 1 litre
                      </span>
                    </div>
                    <div className="relative flex items-center">
                      <input
                        id="quantity-input"
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        defaultValue="100"
                        aria-describedby="quantity-unit-suffix"
                        className="w-full min-h-2xl pl-md pr-20 py-sm bg-light-surface text-light-on-surface border border-light-outline-variant rounded-md font-body text-body-lg tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                      />
                      <span
                        id="quantity-unit-suffix"
                        className="absolute right-4 font-body text-body-md text-light-on-surface-variant pointer-events-none"
                        data-design-text-token="body-md"
                      >
                        litres
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <div className="flex flex-wrap items-baseline justify-between gap-xs">
                      <label
                        htmlFor="people-input"
                        className="font-label text-label-md text-light-on-surface"
                        data-design-text-token="label-md"
                      >
                        How many people need this?
                      </label>
                      <span
                        id="people-error"
                        role="alert"
                        hidden
                        className="font-label text-label-sm text-critical"
                        data-design-text-token="label-sm"
                      >
                        Enter at least 1 person
                      </span>
                    </div>
                    <div className="relative flex items-center">
                      <input
                        id="people-input"
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        defaultValue="50"
                        aria-describedby="people-unit-suffix"
                        className="w-full min-h-2xl pl-md pr-20 py-sm bg-light-surface text-light-on-surface border border-light-outline-variant rounded-md font-body text-body-lg tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                      />
                      <span
                        id="people-unit-suffix"
                        className="absolute right-4 font-body text-body-md text-light-on-surface-variant pointer-events-none"
                        data-design-text-token="body-md"
                      >
                        people
                      </span>
                    </div>
                  </div>
                </div>
                <fieldset className="flex flex-col gap-sm">
                  <legend
                    className="font-label text-label-md text-light-on-surface mb-xs"
                    data-design-text-token="label-md"
                  >
                    Urgency
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-sm">
                    <label className="relative flex items-start gap-sm p-md min-h-2xl rounded-md border border-light-outline-variant bg-light-surface cursor-pointer hover:bg-light-surface-ground has-[:checked]:border-light-primary has-[:checked]:bg-light-primary-container/40 focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-light-primary transition-colors duration-state-change ease-state-change">
                      <input
                        type="radio"
                        name="urgency"
                        defaultValue="critical"
                        className="mt-1 h-4 w-4 text-light-primary border-light-outline-variant focus:ring-light-primary"
                      />
                      <div className="flex flex-col gap-xs min-w-0">
                        <span
                          data-component-id="badge-critical"
                          data-component-type="badge"
                          data-component-variant="error"
                          className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-critical-container text-on-critical-container self-start"
                        >
                          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                            error
                          </span>
                          <span className="font-label text-label-sm" data-design-text-token="label-sm">
                            Critical
                          </span>
                        </span>
                        <span
                          className="font-body text-body-md text-light-on-surface-variant text-pretty"
                          data-design-text-token="body-md"
                        >
                          Immediate health or safety risk within hours
                        </span>
                      </div>
                    </label>
                    <label className="relative flex items-start gap-sm p-md min-h-2xl rounded-md border border-light-outline-variant bg-light-surface cursor-pointer hover:bg-light-surface-ground has-[:checked]:border-light-primary has-[:checked]:bg-light-primary-container/40 focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-light-primary transition-colors duration-state-change ease-state-change">
                      <input
                        type="radio"
                        name="urgency"
                        defaultValue="high"
                        defaultChecked
                        className="mt-1 h-4 w-4 text-light-primary border-light-outline-variant focus:ring-light-primary"
                      />
                      <div className="flex flex-col gap-xs min-w-0">
                        <span
                          data-component-id="badge-high"
                          data-component-type="badge"
                          data-component-variant="warning"
                          className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-high-container text-on-high-container self-start"
                        >
                          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                            warning
                          </span>
                          <span className="font-label text-label-sm" data-design-text-token="label-sm">
                            High
                          </span>
                        </span>
                        <span
                          className="font-body text-body-md text-light-on-surface-variant text-pretty"
                          data-design-text-token="body-md"
                        >
                          Urgent household or block need today
                        </span>
                      </div>
                    </label>
                    <label className="relative flex items-start gap-sm p-md min-h-2xl rounded-md border border-light-outline-variant bg-light-surface cursor-pointer hover:bg-light-surface-ground has-[:checked]:border-light-primary has-[:checked]:bg-light-primary-container/40 focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-light-primary transition-colors duration-state-change ease-state-change">
                      <input
                        type="radio"
                        name="urgency"
                        defaultValue="medium"
                        className="mt-1 h-4 w-4 text-light-primary border-light-outline-variant focus:ring-light-primary"
                      />
                      <div className="flex flex-col gap-xs min-w-0">
                        <span
                          data-component-id="badge-medium"
                          data-component-type="badge"
                          data-component-variant="warning"
                          className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-medium-container text-on-medium-container self-start"
                        >
                          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                            schedule
                          </span>
                          <span className="font-label text-label-sm" data-design-text-token="label-sm">
                            Medium
                          </span>
                        </span>
                        <span
                          className="font-body text-body-md text-light-on-surface-variant text-pretty"
                          data-design-text-token="body-md"
                        >
                          Needed within the next 24 hours
                        </span>
                      </div>
                    </label>
                    <label className="relative flex items-start gap-sm p-md min-h-2xl rounded-md border border-light-outline-variant bg-light-surface cursor-pointer hover:bg-light-surface-ground has-[:checked]:border-light-primary has-[:checked]:bg-light-primary-container/40 focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-light-primary transition-colors duration-state-change ease-state-change">
                      <input
                        type="radio"
                        name="urgency"
                        defaultValue="low"
                        className="mt-1 h-4 w-4 text-light-primary border-light-outline-variant focus:ring-light-primary"
                      />
                      <div className="flex flex-col gap-xs min-w-0">
                        <span
                          data-component-id="badge-low"
                          data-component-type="badge"
                          data-component-variant="status"
                          className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-low-container text-on-low-container self-start"
                        >
                          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                            info
                          </span>
                          <span className="font-label text-label-sm" data-design-text-token="label-sm">
                            Low
                          </span>
                        </span>
                        <span
                          className="font-body text-body-md text-light-on-surface-variant text-pretty"
                          data-design-text-token="body-md"
                        >
                          Routine restock or non-urgent need
                        </span>
                      </div>
                    </label>
                  </div>
                </fieldset>
                <div className="flex flex-col gap-xs">
                  <div className="flex items-baseline justify-between gap-sm">
                    <label
                      htmlFor="notes-input"
                      className="font-label text-label-md text-light-on-surface"
                      data-design-text-token="label-md"
                    >
                      Additional details (optional)
                    </label>
                    <span
                      id="notes-counter"
                      className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                      data-design-text-token="body-md"
                    >
                      0 / 2,000
                    </span>
                  </div>
                  <textarea
                    id="notes-input"
                    rows={3}
                    maxLength={2000}
                    aria-describedby="notes-example"
                    className="w-full px-md py-sm bg-light-surface text-light-on-surface border border-light-outline-variant rounded-md font-body text-body-lg focus:border-light-primary focus:ring-1 focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  />
                  <p
                    id="notes-example"
                    className="font-body text-body-md text-light-on-surface-variant text-pretty"
                    data-design-text-token="body-md"
                  >
                    For example, the school entrance is on the east side
                  </p>
                </div>
                <button
                  type="submit"
                  data-component-id="button-primary"
                  data-component-type="button"
                  data-component-variant="primary"
                  className="w-full inline-flex items-center justify-center gap-sm min-h-2xl px-lg py-sm bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 active:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                >
                  <span className="font-label text-label-lg" data-design-text-token="label-lg">
                    Continue to location
                  </span>
                  <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </form>
            </div>
            <aside aria-label="Request guidance" className="hidden lg:flex lg:col-span-5 flex-col gap-lg">
              <div className="bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col gap-md">
                <h2
                  className="font-headline text-title-lg text-light-on-surface"
                  data-design-text-token="title-lg"
                >
                  What happens next
                </h2>
                <ol className="flex flex-col gap-md">
                  <li className="flex items-start gap-sm">
                    <span className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm tabular-nums shrink-0">
                      1
                    </span>
                    <div className="flex flex-col gap-xs">
                      <span
                        className="font-label text-label-md text-light-on-surface"
                        data-design-text-token="label-md"
                      >
                        Describe the need
                      </span>
                      <span
                        className="font-body text-body-md text-light-on-surface-variant"
                        data-design-text-token="body-md"
                      >
                        Choose one resource per request so dispatchers can route the right vehicle.
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-sm">
                    <span className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-light-surface-muted text-light-on-surface-variant font-label text-label-sm tabular-nums shrink-0">
                      2
                    </span>
                    <div className="flex flex-col gap-xs">
                      <span
                        className="font-label text-label-md text-light-on-surface"
                        data-design-text-token="label-md"
                      >
                        Pin the drop-off point
                      </span>
                      <span
                        className="font-body text-body-md text-light-on-surface-variant"
                        data-design-text-token="body-md"
                      >
                        Mark the nearest safe landmark or road access point in your area.
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-sm">
                    <span className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-light-surface-muted text-light-on-surface-variant font-label text-label-sm tabular-nums shrink-0">
                      3
                    </span>
                    <div className="flex flex-col gap-xs">
                      <span
                        className="font-label text-label-md text-light-on-surface"
                        data-design-text-token="label-md"
                      >
                        Review and send
                      </span>
                      <span
                        className="font-body text-body-md text-light-on-surface-variant"
                        data-design-text-token="body-md"
                      >
                        You will receive a short reference code such as R-104 to track updates.
                      </span>
                    </div>
                  </li>
                </ol>
              </div>
            </aside>
          </div>
        </main>
        <CitizenNav />
      </div>
    </div>
  )
}
