"use client";
import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Heart, Search, Leaf, ArrowRight, Info } from "lucide-react";
import { animals } from "@/data/animals";
import { useFavourites } from "@/hooks/useFavourites";
import Input from "@/components/ui/Input";
import Link from "next/link";
import Image from "next/image";
import Button from "@/components/ui/Button";

const Animals = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const { favourites, toggleFavourite } = useFavourites();

  const filteredAnimals = animals.filter(
    (animal) =>
      animal.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      animal.scientificName.toLowerCase().includes(searchQuery.toLowerCase())
    );
    
    const getFavorites = () => {
      const storedFavourites = localStorage.getItem("favourites");
      return storedFavourites ? JSON.parse(storedFavourites) : [];
    };

  const handleToggleFavourite = (id, name) => {
    toggleFavourite(id, name);
  };

  return (
    <Layout>
      <div className="container py-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="font-display text-3xl font-bold text-foreground md:text-4xl">
            Our British Wildlife
          </h1>
          <p className="mt-3 text-muted-foreground">
            Discover the native animals we care for at Jacob Wildlife Centre
          </p>
        </div>

        {/* Search */}
        <div className="mb-8 flex justify-center">
          <div className="relative w-full max-w-fit">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search animals..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-transparent! w-80!"
            />
          </div>
        </div>

        {/* Info Banner */}
        <div className="mb-8 flex items-start gap-3 rounded-lg border border-primary/20 bg-primary/5 p-4">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          <div>
            <p className="text-sm text-foreground">
              <strong>Did you know?</strong> All animals at our centre are
              native to Britain. Tap the heart icon to save your favourites and
              plan your visit!
            </p>
          </div>
        </div>

        {/* Animals Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredAnimals.map((animal, index) => {
            const isFavourite = favourites.includes(animal.id);
            return (
              <article
                key={animal.id}
                className="card-nature relative overflow-hidden animate-fade-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {/* Favourite Button */}
                <button
                  onClick={() => handleToggleFavourite(animal.id, animal.name)}
                  className={`absolute right-4 top-4 z-10 rounded-full p-2 transition-all ${
                    isFavourite
                      ? "bg-accent text-accent-foreground"
                      : "bg-background/80 text-muted-foreground hover:text-accent"
                  }`}
                  aria-label={
                    isFavourite ? "Remove from favourites" : "Add to favourites"
                  }
                >
                  <Heart
                    className={`h-5 w-5 ${isFavourite ? "fill-current" : ""}`}
                  />
                </button>

                {/* Image Placeholder */}
                <div className="mb-4 overflow-hidden rounded-lg bg-muted aspect-video flex items-center justify-center">
                  <Image
                    src={animal.imgMobile}
                    alt={animal.name}
                    width={500}
                    height={500}
                    className="object-cover"
                  />
                </div>

                {/* Content */}
                <div className="space-y-2">
                  <h2 className="font-display text-xl font-bold text-foreground">
                    {animal.name}
                  </h2>
                  <p className="text-sm italic text-muted-foreground">
                    {animal.scientificName}
                  </p>
                  <p className="text-sm text-muted-foreground line-clamp-3">
                    {animal.description}
                  </p>

                  {/* Location Badge */}
                  <div className="flex items-center gap-2 text-xs text-primary">
                    <span className="rounded-full bg-primary/10 px-3 py-1">
                      📍 {animal.location.zone}
                    </span>
                  </div>

                  {/* View Details Link */}
                  <Link
                    href={`/animals/${animal.id}`}
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                  >
                    View Details
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredAnimals.length === 0 && (
          <div className="py-16 text-center">
            <Leaf className="mx-auto h-16 w-16 text-muted-foreground/30" />
            <h3 className="mt-4 font-display text-xl font-bold text-foreground">
              No animals found
            </h3>
            <p className="mt-2 text-muted-foreground">
              Try adjusting your search query
            </p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => setSearchQuery("")}
            >
              Clear Search
            </Button>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Animals;
