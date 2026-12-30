import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Loader2 } from "lucide-react";
import { Button } from "../../components/ui/button";
import { useToast } from "../../components/ui/toast";
import { useOnboarding } from "../../hooks/useOnboarding";
import { onboardingApi } from "../../services/onboardingApi";
import OnboardingCard from "./components/OnboardingCard";
import SellbirdOverview from "./components/SellbirdOverview";
import SetupSuccess from "./components/SetupSuccess";
import StepGuidancePanel from "./components/StepGuidancePanel";
import StepProgress from "./components/StepProgress";
import BuyingSignalsStep from "./steps/BuyingSignalsStep";
import CompanyProductStep from "./steps/CompanyProductStep";
import IdealCustomerStep from "./steps/IdealCustomerStep";
import OutreachConfigurationStep from "./steps/OutreachConfigurationStep";

export default function OnboardingPage({ theme }) {
  const navigate = useNavigate();
  const { success, error: toastError } = useToast();
  const {
    profile,
    initialized,
    onboardingCompleted,
    channelReadiness,
    discoveryProviders,
    applyUpdate,
  } = useOnboarding();

  const [step, setStep] = useState(() =>
    profile?.onboarding_completed ? 1 : Math.max(1, Math.min(Number(profile?.onboarding_step || 1), 4))
  );
  const [maxReachableStep, setMaxReachableStep] = useState(() =>
    profile?.onboarding_completed ? 4 : Math.max(1, Math.min(Number(profile?.onboarding_step || 1), 4))
  );
  const [editingSetup, setEditingSetup] = useState(false);
  const [saving, setSaving] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [completedView, setCompletedView] = useState(false);
  const [apiError, setApiError] = useState("");
  const sourcesInitializedRef = useRef(false);

  const [companyInfo, setCompanyInfo] = useState({
    company_name: "",
    company_website: "",
    product_name: "",
    product_website_url: "",
    product_description: "",
    problems_solved: [],
    product_pricing: "",
    main_offer: "",
    unique_value_proposition: "",
  });

  const [icpConfig, setIcpConfig] = useState({
    target_industries: [],
    target_countries: ["USA"],
    target_regions: [],
    company_size: "20-100",
    company_type: "B2B",
    target_titles: ["Founder", "CEO", "Co-Founder"],
    target_departments: [],
    company_keywords: [],
    excluded_industries: [],
    excluded_companies: [],
  });

  const [signalsConfig, setSignalsConfig] = useState({
    buying_signals: ["hiring", "tech_adoption"],
    custom_signals: [],
    expansion_signals: true,
    launch_signals: true,
    tech_adoption_signals: true,
    max_contacts_per_company: 2,
    min_qualification_score: 60,
    email_verification_preference: true,
    phone_enrichment_preference: false,
    require_source_evidence: true,
    discovery_sources: ["osm"],
  });

  const [outreachConfig, setOutreachConfig] = useState({
    channels: {
      email: { enabled: false },
      voice: { enabled: false },
      whatsapp: { enabled: false },
    },
    campaign_goal: "book_meeting",
    daily_sending_limits: { email: 30, voice: 20, whatsapp: 20 },
    approval_required_first_outreach: true,
    follow_up_preferences: { enabled: true, max_followups: 3 },
    sending_timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC",
    outreach_working_hours: { start: "09:00", end: "18:00" },
  });

  const stepInitializedRef = useRef(false);

  useEffect(() => {
    if (!profile) return;
    const savedStep = Math.max(1, Math.min(Number(profile.onboarding_step || 1), 4));
    const isCompleted = Boolean(profile.onboarding_completed);
    if (!stepInitializedRef.current) {
      stepInitializedRef.current = true;
      setStep(isCompleted ? 1 : savedStep);
    }
    setMaxReachableStep((prev) => Math.max(prev, isCompleted ? 4 : savedStep));
    if (profile.company_info && Object.keys(profile.company_info).length) {
      setCompanyInfo((prev) => ({ ...prev, ...profile.company_info }));
    }
    if (profile.icp_config && Object.keys(profile.icp_config).length) {
      setIcpConfig((prev) => ({ ...prev, ...profile.icp_config }));
    }
    if (profile.signals_contact_config && Object.keys(profile.signals_contact_config).length) {
      setSignalsConfig((prev) => ({ ...prev, ...profile.signals_contact_config }));
    }
    if (profile.outreach_config && Object.keys(profile.outreach_config).length) {
      setOutreachConfig((prev) => ({ ...prev, ...profile.outreach_config }));
    }
  }, [profile]);

  useEffect(() => {
    if (sourcesInitializedRef.current) return;
    if (!Array.isArray(discoveryProviders) || discoveryProviders.length === 0) return;
    const configuredKeys = discoveryProviders
      .filter((p) => p.provider_key === "osm" || p.enabled || p.configured_secret_keys?.length > 0)
      .map((p) => p.provider_key);
    sourcesInitializedRef.current = true;
    if (configuredKeys.length <= 1) return;
    setSignalsConfig((prev) => {
      const curr = Array.isArray(prev.discovery_sources) ? prev.discovery_sources : [];
      if (curr.length === 0 || (curr.length === 1 && curr[0] === "osm")) {
        return { ...prev, discovery_sources: configuredKeys };
      }
      return prev;
    });
  }, [discoveryProviders]);

  const handleAnalyzeWebsite = async (url) => {
    const target = String(url || "").trim();
    if (!target) {
      toastError("Website required", "Enter a company or product website URL first.");
      return;
    }
    try {
      setAnalyzing(true);
      setApiError("");
      const res = await onboardingApi.analyzeWebsite(target, companyInfo.company_name);
      const ex = res?.extracted || {};
      setCompanyInfo((prev) => ({
        ...prev,
        company_name: ex.company_name || prev.company_name,
        company_website: ex.company_website || prev.company_website,
        product_name: ex.product_name || prev.product_name,
        product_website_url: ex.product_website_url || prev.product_website_url,
        product_description: ex.product_description || prev.product_description,
        problems_solved: ex.problems_solved?.length ? ex.problems_solved : prev.problems_solved,
        product_pricing: ex.product_pricing || prev.product_pricing,
        main_offer: ex.main_offer || prev.main_offer,
        unique_value_proposition: ex.unique_value_proposition || prev.unique_value_proposition,
      }));
      if (ex.target_industries?.length && !icpConfig.target_industries.length) {
        setIcpConfig((prev) => ({ ...prev, target_industries: ex.target_industries }));
      }
      success("Website analyzed", "AI-extracted details populated. Review and edit before continuing.");
    } catch (err) {
      const msg = err.message || "Could not analyze website.";
      setApiError(msg);
      toastError("Analysis failed", msg);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleSaveStep = async (stepNumber, payload, nextStep) => {
    try {
      setSaving(true);
      setApiError("");
      const updated = await onboardingApi.saveStep(stepNumber, {
        ...payload,
        next_step: nextStep,
      });
      applyUpdate({
        ...updated,
        onboardingCompleted: Boolean(updated?.onboardingCompleted ?? profile?.onboarding_completed),
      });
      setStep(nextStep);
      setMaxReachableStep((prev) => Math.max(prev, nextStep));
    } catch (err) {
      const msg = err.message || "Could not save onboarding step.";
      setApiError(msg);
      toastError("Save failed", msg);
    } finally {
      setSaving(false);
    }
  };

  const handleComplete = async () => {
    try {
      setSaving(true);
      setApiError("");
      const res = await onboardingApi.completeOnboarding({
        company_info: companyInfo,
        icp_config: icpConfig,
        signals_contact_config: signalsConfig,
        outreach_config: outreachConfig,
      });
      if (res?.onboardingCompleted || res?.profile?.onboarding_completed) {
        setCompletedView(true);
        success("Setup completed", "Your NOVA AI Prospecting Engine is ready.");
      }
    } catch (err) {
      const msg = err.message || "Failed to complete onboarding.";
      setApiError(msg);
      toastError("Completion failed", msg);
    } finally {
      setSaving(false);
    }
  };

  const handleGoFindLeads = async () => {
    applyUpdate({ onboardingCompleted: true, onboardingStep: 4 });
    navigate("/find-leads", { replace: true });
  };

  const handleOpenEditStep = (targetStep = 1) => {
    setCompletedView(false);
    setMaxReachableStep(4);
    setStep(Math.max(1, Math.min(Number(targetStep) || 1, 4)));
    setEditingSetup(true);
  };

  const showOverview = initialized && onboardingCompleted && !editingSetup && !completedView;

  return (
    <div data-dashboard-theme={theme} className="nova-workspace-colors min-h-svh w-full bg-gradient-to-b from-primary/5 via-background to-accent/30 text-foreground">
      <main className="flex min-h-svh w-full flex-col gap-6 px-4 py-6 sm:px-8 sm:py-8 lg:px-12">
        <div className="flex items-center justify-between gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => navigate("/dashboard")}
            className="rounded-full gap-1.5"
          >
            <ArrowLeft className="size-4" />
            Back to Dashboard
          </Button>
          {onboardingCompleted && editingSetup && !completedView && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setEditingSetup(false)}
              className="rounded-full text-xs"
            >
              Back to Overview
            </Button>
          )}
        </div>

        {!initialized ? (
          <div className="flex flex-1 items-center justify-center py-24">
            <div className="flex flex-col items-center gap-3 text-center">
              <Loader2 className="size-7 animate-spin text-primary" />
              <p className="text-sm text-muted-foreground">Loading your Sellbird workspace...</p>
            </div>
          </div>
        ) : showOverview ? (
          <SellbirdOverview
            companyInfo={companyInfo}
            icpConfig={icpConfig}
            signalsConfig={signalsConfig}
            outreachConfig={outreachConfig}
            onEditStep={handleOpenEditStep}
            onGoFindLeads={handleGoFindLeads}
          />
        ) : (
          <>
            {!completedView && (
              <div className="space-y-5 text-center">
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                    Sellbird · Autonomous Sales Engine
                  </p>
                  <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    Build Your Autonomous Sales Engine
                  </h1>
                </div>
                <StepProgress
                  currentStep={step}
                  maxReachableStep={maxReachableStep}
                  onStepSelect={(selected) => setStep(selected)}
                />
              </div>
            )}

            {apiError && (
              <div className="w-full rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                {apiError}
              </div>
            )}

            {completedView ? (
              <SetupSuccess onGoFindLeads={handleGoFindLeads} />
            ) : (
              <div className="grid w-full grid-cols-1 items-stretch gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,calc(45%_-_70px))] xl:grid-cols-[minmax(0,1fr)_minmax(0,calc(50%_-_70px))]">
                <OnboardingCard>
                  {step === 1 && (
                    <CompanyProductStep
                      data={companyInfo}
                      onChange={setCompanyInfo}
                      onAnalyzeWebsite={handleAnalyzeWebsite}
                      analyzing={analyzing}
                      saving={saving}
                      onNext={() => handleSaveStep(1, { company_info: companyInfo }, 2)}
                    />
                  )}

                  {step === 2 && (
                    <IdealCustomerStep
                      data={icpConfig}
                      onChange={setIcpConfig}
                      saving={saving}
                      onBack={() => setStep(1)}
                      onNext={() => handleSaveStep(2, { icp_config: icpConfig }, 3)}
                    />
                  )}

                  {step === 3 && (
                    <BuyingSignalsStep
                      data={signalsConfig}
                      onChange={setSignalsConfig}
                      discoveryProviders={discoveryProviders}
                      saving={saving}
                      onBack={() => setStep(2)}
                      onNext={() => handleSaveStep(3, { signals_contact_config: signalsConfig }, 4)}
                    />
                  )}

                  {step === 4 && (
                    <OutreachConfigurationStep
                      companyInfo={companyInfo}
                      icpConfig={icpConfig}
                      signalsConfig={signalsConfig}
                      data={outreachConfig}
                      onChange={setOutreachConfig}
                      readiness={channelReadiness}
                      saving={saving}
                      onBack={() => setStep(3)}
                      onComplete={handleComplete}
                    />
                  )}
                </OnboardingCard>

                <StepGuidancePanel step={step} />
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
