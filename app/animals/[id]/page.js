"use client";
import { Layout } from "@/components/layout/Layout";
import {
  ArrowLeft,
  Heart,
  MapPin,
  Leaf,
  Info,
  AlertTriangle,
} from "lucide-react";
import { animals } from "@/data/animals";
import { useFavourites } from "@/hooks/useFavourites";
import { use } from "react";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Image from "next/image";

const AnimalDetail = ({ params }) => {
  const { id } = use(params);
  const { isFavourite, toggleFavourite } = useFavourites();

  const animal = animals.find((a) => a.id === id);

  if (!animal) {
    return (
      <Layout>
        <div className="container py-16 text-center">
          <AlertTriangle className="mx-auto h-16 w-16 text-destructive" />
          <h1 className="mt-4 font-display text-2xl font-bold">
            Animal Not Found
          </h1>
          <p className="mt-2 text-muted-foreground">
            We couldn't find an animal with that ID.
          </p>
          <Link href="/animals">
            <Button className="mt-6 gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Animals
            </Button>
          </Link>
        </div>
      </Layout>
    );
  }

  const favourite = isFavourite(animal.id);

  const handleToggleFavourite = () => {
    toggleFavourite(animal.id);
    if (favourite) {
      alert(`${animal.name} removed from favourites!`);
    } else {
      alert(`${animal.name} added to favourites!`);
    }
  };

  return (
    <Layout>
      <div className="container py-8">
        {/* Back Button */}
        <Link
          href="/animals"
          className="mb-6 inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to all animals
        </Link>

        <article className="grid gap-8 lg:grid-cols-2 max-w-160 mx-auto">
          {/* Image Section */}
          <div className="relative">
            <div className="aspect-square  rounded-2xl bg-muted flex items-center justify-center">
              <Image
                src={animal.imgTablet}
                width={500}
                height={500}
                alt={animal.name}
                className="object-cover w-full h-full rounded-2xl"
              />
            </div>
            {/* Favourite Button */}
            <button
              onClick={handleToggleFavourite}
              className={`absolute right-4 top-4 rounded-full p-3 transition-all ${
                favourite
                  ? "bg-accent text-accent-foreground"
                  : "bg-background/90 text-muted-foreground hover:text-accent"
              }`}
              aria-label={
                favourite ? "Remove from favourites" : "Add to favourites"
              }
            >
              <Heart className={`h-6 w-6 ${favourite ? "fill-current" : ""}`} />
            </button>
          </div>

          {/* Content Section */}
          <div className="space-y-6 ">
            <div>
              <h1 className="font-display text-3xl font-bold text-foreground md:text-4xl">
                {animal.name}
              </h1>
              <p className="mt-1 text-lg italic text-muted-foreground">
                {animal.scientificName}
              </p>
            </div>

            {/* Location Badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-primary">
              <MapPin className="h-4 w-4" />
              <span className="font-semibold">{animal.location.zone}</span>
            </div>

            {/* Description */}
            <p className="text-foreground leading-relaxed">
              {animal.description}
            </p>

            {/* Info Cards */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="card-nature">
                <h4 className="font-semibold text-foreground">Habitat</h4>
                <p className="mt-1 text-sm text-muted-foreground">
                  {animal.habitat}
                </p>
              </div>
              <div className="card-nature">
                <h4 className="font-semibold text-foreground">Diet</h4>
                <p className="mt-1 text-sm text-muted-foreground">
                  {animal.diet}
                </p>
              </div>
            </div>

            {/* Conservation Status */}
            <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
              <div className="flex items-start gap-3">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <h4 className="font-semibold text-foreground">
                    Conservation Status
                  </h4>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {animal.conservation}
                  </p>
                </div>
              </div>
            </div>

            {/* Fun Fact */}
            <div className="rounded-lg bg-accent/10 p-4">
              <h4 className="font-semibold text-foreground">🌟 Fun Fact</h4>
              <p className="mt-1 text-muted-foreground">{animal.funFact}</p>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-4">
              <Button
                onClick={handleToggleFavourite}
                variant={favourite ? "outline" : "default"}
                className="gap-2 hover:cursor-pointer border-primary/20 border hover:bg-primary hover:text-primary-foreground"
              >
                <Heart
                  className={`h-4 w-4 ${favourite ? "fill-current" : ""}`}
                />
                {favourite ? "Remove from Favourites" : "Add to Favourites"}
              </Button>
              <Link href="/map">
                <Button variant="outline" className="gap-2">
                  <MapPin className="h-4 w-4" />
                  Find on Map
                </Button>
              </Link>
            </div>
          </div>
        </article>
      </div>
    </Layout>
  );
};

export default AnimalDetail;
