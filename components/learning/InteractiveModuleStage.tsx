"use client";

import React from "react";
import type { LearningModule } from "@/types/luma";
import {
  AdvertisingIdInteractive,
  CookiesInteractive,
  CrossSiteTrackingInteractive,
  DataBrokersInteractive,
  DataCollectionInteractive,
  FootprintInteractive,
  RecommenderInteractive,
} from "@/components/learning/illustrations/CollectionIllustrations";
import {
  DataBreachInteractive,
  E2EEInteractive,
  FakeProfileInteractive,
  PhishingInteractive,
  PrivacyPolicyInteractive,
  ProtectionLayersInteractive,
  SocialEngineeringInteractive,
} from "@/components/learning/illustrations/ProtectionIllustrations";

export function InteractiveModuleStage({
  type,
}: {
  type: LearningModule["illustrationType"];
}) {
  return (
    <div className="rounded-[16px] border border-[var(--color-border-strong)] bg-[var(--color-canvas-secondary)] p-5">
      {type === "footprint" && <FootprintInteractive />}
      {type === "brokers" && <DataBrokersInteractive />}
      {type === "collection" && <DataCollectionInteractive />}
      {type === "cross-site" && <CrossSiteTrackingInteractive />}
      {type === "cookies" && <CookiesInteractive />}
      {type === "ad-id" && <AdvertisingIdInteractive />}
      {type === "recommender" && <RecommenderInteractive />}
      {type === "breach" && <DataBreachInteractive />}
      {type === "phishing" && <PhishingInteractive />}
      {type === "fake-profile" && <FakeProfileInteractive />}
      {type === "e2ee" && <E2EEInteractive />}
      {type === "policy" && <PrivacyPolicyInteractive />}
      {type === "social-eng" && <SocialEngineeringInteractive />}
      {type === "protection" && <ProtectionLayersInteractive />}
    </div>
  );
}
