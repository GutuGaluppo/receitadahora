"use client";

import { MotionConfig } from "framer-motion";
import type { CatalogStatus } from "@/services/studio-content";
import type { Recipe } from "@/types";
import { Home } from "./Home";
import { Onboarding } from "./Onboarding";
import { Splash } from "./Splash";
import { AppProvider, useApp } from "./providers/AppProvider";
import { AuthProvider } from "./providers/AuthProvider";
import { CatalogProvider, useCatalog } from "./providers/CatalogProvider";
import { WeatherProvider } from "./providers/WeatherProvider";

function CatalogUnavailable() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-5 px-8 text-center">
      <h1 className="headline">Estamos preparando as receitas</h1>
      <p className="max-w-sm text-muted">
        Não conseguimos carregar as sugestões agora. Seus dados continuam salvos; tente novamente em instantes.
      </p>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="btn btn-primary press mt-4"
      >
        Tentar de novo
      </button>
    </main>
  );
}

function Gate() {
  const { ready, data } = useApp();
  const { recipes } = useCatalog();
  if (!ready) return <Splash />;
  // Sem catálogo confiável (Studio fora do ar e sem fallback seguro) o app NÃO recomenda nada.
  if (recipes.length === 0) return <CatalogUnavailable />;
  if (!data.onboarded) return <Onboarding />;
  // Terminou o onboarding → entra direto na Home, que gera a primeira sugestão.
  return <Home />;
}

export function App({ recipes, catalogStatus }: { recipes: Recipe[]; catalogStatus: CatalogStatus }) {
  return (
    <CatalogProvider recipes={recipes} status={catalogStatus}>
      <AuthProvider>
        <AppProvider>
          <WeatherProvider>
            {/* Movimento reduzido: o Motion troca deslocamentos por opacidade no app inteiro. */}
            <MotionConfig reducedMotion="user">
              <Gate />
            </MotionConfig>
          </WeatherProvider>
        </AppProvider>
      </AuthProvider>
    </CatalogProvider>
  );
}
