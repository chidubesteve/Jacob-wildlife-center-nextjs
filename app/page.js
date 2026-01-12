"use client";
import { Layout } from "@/components/layout/Layout";
import {
  ArrowRight,
  Heart,
  MapPin,
  Calendar,
  Leaf,
  Shield,
  Users,
} from "lucide-react";
import { animals } from "@/data/animals";
import Link from "next/link";
import Button from "@/components/ui/Button";

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <main className="">

      <section className="hero-squirrel w-full sm:w-[90%] sm:mx-auto my-6 rounded-xl shadow-card py-8 sm:py-16 animate-[fadeIn_0.8s_ease-out_0.2s_both] max-h-140">
        
        <div
          className="
      grid
      gap-8
      items-center
      lg:grid-cols-2
      md:gap-16
      container
    "
        >
          <div className="grid gap-8 md:items-center">
            <div className="space-y-6 animate-fade-in">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 md:px-4 md:py-2 text-md font-semibold text-primary w-max-content whitespace-nowrap px-2 py-1 md:text-base text-sm">
                <Shield className="h-4 w-4" />
                Protecting British Wildlife Since 2010
              </div>
              <h1 className="font-display text-4xl font-bold leading-tight text-primary-foreground md:text-5xl lg:text-6xl">
                Welcome to{" "}
                <span className="text-gradient">Jacob Wildlife Centre</span>
              </h1>
              <p className="text-lg text-muted md:text-xl dark:text-muted-foreground">
                Based near Liverpool, we rescue, rehabilitate, and rehome
                British wildlife. From hedgehogs to barn owls, every animal
                deserves a second chance.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/animals" className="btn btn-primary gap-2">
                  Meet Our Animals
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link
                  href="/events"
                  className="inline-flex items-center gap-2 rounded-full border-2 hover:border-accent border-primary text-primary px-8 py-4 font-semibold active:text-primary-foreground transition-all hover:bg-accent hover:text-primary-foreground"
                >
                  <Calendar className="h-5 w-5" />
                  Upcoming Events
                </Link>
              </div>
            </div>
            {/* <div
              className="relative flex justify-center"
              style={{ animationDelay: "0.2s" }}
            >
              <div className="relative">
                <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 blur-2xl" />
                <img
                  src={badgerLogo}
                  alt="Jacob Wildlife Centre Badger Logo"
                  className="relative h-64 w-auto animate-float md:h-80"
                />
              </div>
            </div> */}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-border bg-muted/30 py-12">
        <div className="container">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {[
              { value: "500+", label: "Animals Rescued Yearly" },
              { value: "85%", label: "Released Back to Wild" },
              { value: "6", label: "Native Species Housed" },
              { value: "10K+", label: "Visitors Each Year" },
            ].map((stat, index) => (
              <div
                key={stat.label}
                className="text-center animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="font-display text-3xl font-bold text-primary md:text-4xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Animals */}
      <section className="py-16">
        <div className="container">
          <div className="mb-10 text-center">
            <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl">
              Meet Our Residents
            </h2>
            <p className="mt-3 text-muted-foreground">
              These British animals call our centre home
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {animals.slice(0, 3).map((animal, index) => (
              <Link
                key={animal.id}
                href={`/animals/${animal.id}`}
                className="group card-nature transition-all hover:scale-[1.02] animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="mb-4 overflow-hidden rounded-lg bg-muted aspect-video flex items-center justify-center">
                  <img
                    src={animal.imgTablet}
                    alt={animal.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <h3 className="font-display text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {animal.name}
                </h3>
                <p className="mt-1 text-sm italic text-muted-foreground">
                  {animal.scientificName}
                </p>
                <p className="mt-3 text-sm text-muted-foreground line-clamp-2">
                  {animal.description}
                </p>
                <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-primary">
                  Learn more
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/animals">
              <Button size="lg" variant="outline" className="gap-2 dark:text-primary-foreground dark:hover:bg-muted">
                View All Animals
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="bg-muted/30 py-16">
        <div className="container">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: MapPin,
                title: "Interactive Map",
                description:
                  "Explore our centre and find where each animal lives",
                link: "/map",
                color: "text-nature-sky",
              },
              {
                icon: Heart,
                title: "Your Favourites",
                description: "Save your favourite animals and plan your visit",
                link: "/favourites",
                color: "text-accent",
              },
              {
                icon: Users,
                title: "Kids Zone",
                description:
                  "Fun wildlife tips and activities for young explorers",
                link: "/kids",
                color: "text-child-primary",
              },
            ].map((item, index) => (
              <Link
                key={item.title}
                href={item.link}
                className="group card-nature flex items-start gap-4 transition-all hover:scale-[1.02] animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`rounded-full bg-background p-3 ${item.color}`}>
                  <item.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Conservation Message */}
      <section className="py-16">
        <div className="container">
          <div className="card-nature text-center">
            <Leaf className="mx-auto h-12 w-12 text-primary" />
            <h2 className="mt-4 font-display text-2xl font-bold text-foreground md:text-3xl">
              Our Conservation Mission
            </h2>
            <p className="mx-auto mt-4 max-w-4xl text-muted-foreground">
              At Jacob Wildlife Centre, we believe every creature matters. Our
              dedicated team works tirelessly to rescue injured and orphaned
              wildlife, providing expert care and rehabilitation. When possible,
              we release animals back into the wild where they belong. Those who
              cannot survive independently find a permanent, loving home with
              us.
            </p>
            <div className="mt-6">
              <Link href="/events" className="btn btn-outline gap-2">
                Support Our Work
                <Heart className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
      </main>
    </Layout>
  );
};

export default Index;
