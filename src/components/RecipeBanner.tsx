import { useState } from 'react';
import { ArrowRight, ChevronDown, Clock, Users, Utensils } from 'lucide-react';
import { BRAND_IMAGES, RECIPES } from '../data/catalog';
import type { RecipeItem } from '../types/store';

interface RecipeBannerProps {
  onSelectRecipe: (recipe: RecipeItem) => void;
}

export function RecipeBanner({ onSelectRecipe }: RecipeBannerProps) {
  const [showRecipes, setShowRecipes] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const handleToggleRecipes = () => {
    setShowRecipes((prev) => {
      const next = !prev;
      if (next) {
        setTimeout(() => {
          document.getElementById('recipe-cards-list')?.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
          });
        }, 60);
      }
      return next;
    });
  };

  return (
    <section
      id="recipes"
      className="scroll-mt-[82px] bg-[#FAF9F0] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Main dark-green + food photography banner */}
        <div className="grid grid-cols-1 overflow-hidden rounded-[18px] bg-[#064B32] shadow-[0_24px_60px_-28px_rgba(6,75,50,0.45)] lg:grid-cols-12 items-stretch">
          {/* Left Content Panel */}
          <div className="relative flex flex-col justify-center p-8 sm:p-11 lg:col-span-5 lg:p-12 xl:p-14">
            {/* Subtle botanical corner leaf SVG */}
            <svg
              width="140"
              height="140"
              viewBox="0 0 140 140"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-8 -left-8 text-[#8DAE68]/15"
            >
              <path
                d="M16 124C34 78 68 42 122 18c-8 50-38 88-106 106Z"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M16 124L122 18"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </svg>

            <p className="relative text-[12px] font-semibold uppercase tracking-[0.2em] text-[#E6AF25]">
              Cook with Confidence
            </p>

            <h2 className="relative mt-3 font-serif text-[32px] font-semibold leading-[1.15] tracking-[-0.015em] text-[#FAF9F0] sm:text-[38px] lg:text-[42px]">
              Make Every Meal a Little More Special
            </h2>

            <p className="relative mt-4 text-[15.5px] leading-[1.68] text-[#EAF1DF]/90">
              Whether you are preparing traditional family curries, roasting golden vegetables, or
              baking warm flatbreads for the table, DEA Premium Gold Cooking Oil fits naturally
              into every kitchen moment.
            </p>

            <div className="relative mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleToggleRecipes}
                aria-expanded={showRecipes}
                aria-controls="recipe-cards-list"
                className="group inline-flex min-h-[48px] items-center gap-2 rounded-[10px] bg-[#E6AF25] px-6 py-3.5 text-[15px] font-semibold text-[#064B32] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#efc042] cursor-pointer whitespace-nowrap"
              >
                <span>{showRecipes ? 'Hide Recipes' : 'Explore Our Recipes'}</span>
                {showRecipes ? (
                  <ChevronDown className="h-4 w-4 rotate-180 transition-transform" strokeWidth={2.2} />
                ) : (
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    strokeWidth={2.2}
                  />
                )}
              </button>
            </div>
          </div>

          {/* Right Appetizing Food Image */}
          <div className="relative min-h-[290px] sm:min-h-[360px] lg:col-span-7 lg:min-h-full overflow-hidden bg-[#073D2B]">
            {!imgFailed ? (
              <img
                src={BRAND_IMAGES.recipeBanner}
                alt="Freshly roasted heirloom carrots, blistered cherry tomatoes, zucchini rounds, and golden herb potatoes plated on ceramic tableware"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-[#073D2B] p-8 text-center text-[#FAF9F0]">
                <Utensils className="h-12 w-12 text-[#E6AF25]" strokeWidth={1.5} />
                <p className="mt-3 font-serif text-2xl">Seasonal Kitchen Recipes</p>
              </div>
            )}

            {/* Measured bottom scrim for handwritten accent readability */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#073D2B]/80 via-[#073D2B]/30 to-transparent"
            />
            <p className="pointer-events-none absolute bottom-5 right-6 font-script text-[28px] sm:text-[34px] font-medium leading-none text-[#FAF9F0] drop-shadow-sm">
              Fresh from your kitchen
            </p>
          </div>
        </div>

        {/* Interactive Recipe Inspiration Grid */}
        <div
          id="recipe-cards-list"
          className={`mt-8 transition-all duration-300 ${
            showRecipes ? 'block animate-fade-up' : 'hidden'
          }`}
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {RECIPES.map((recipe) => (
              <article
                key={recipe.id}
                className="flex flex-col justify-between rounded-[14px] border border-[#064B32]/12 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#064B32]/28"
              >
                <div>
                  <p className="text-[12px] font-medium text-[#648B42]">
                    {recipe.category}
                  </p>
                  <h3 className="mt-2 font-serif text-[21px] font-semibold leading-[1.3] text-[#064B32]">
                    {recipe.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#24392E]/82">
                    {recipe.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[#24392E]/70">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#648B42]" strokeWidth={1.8} />
                      <span>Prep {recipe.prepTime} · Cook {recipe.cookTime}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-[#648B42]" strokeWidth={1.8} />
                      <span>{recipe.servings}</span>
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectRecipe(recipe)}
                  className="mt-6 inline-flex min-h-[42px] items-center gap-1.5 self-start text-[14px] font-semibold text-[#064B32] transition-colors hover:text-[#648B42] cursor-pointer"
                >
                  <span>View Recipe Steps</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </button>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
