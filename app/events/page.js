"use client"
import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Calendar, Users, Baby, Heart, Clock, MapPin, Ticket } from 'lucide-react';
import events from '@/data/events';
import Button from '@/components/ui/Button';
import { useRouter } from 'next/navigation';
import Link from 'next/link';




const categoryConfig = {
  adults: { icon: Users, label: 'Adults Only', color: 'bg-nature-bark text-primary-foreground' },
  families: { icon: Heart, label: 'Family Friendly', color: 'bg-primary text-primary-foreground' },
  children: { icon: Baby, label: 'Children', color: 'bg-child-primary text-primary-foreground' },
};

const Events = () => {
    const [selectedCategory, setSelectedCategory] = useState('all');
    const router = useRouter();


  const filteredEvents =
    selectedCategory === 'all'
      ? events
      : events.filter((e) => e.category === selectedCategory);

  const handleBook = (eventTitle) => {
    // Redirect to login/signup page
    router.push("/login?redirect=voucher");
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-GB', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <Layout>
      <div className="container py-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="font-display text-3xl font-bold text-foreground md:text-4xl">
            Events & Activities
          </h1>
          <p className="mt-3 text-muted-foreground">
            Join us for exciting wildlife experiences throughout the year
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-8 flex flex-wrap justify-center gap-3">
          <Button
            variant={selectedCategory === "all" ? "primary" : "secondary"}
            onClick={() => setSelectedCategory("all")}
            className="gap-2"
          >
            <Calendar className="h-4 w-4" />
            All Events
          </Button>
          {Object.keys(categoryConfig).map((cat) => {
            const config = categoryConfig[cat];
            return (
              <Button
                key={cat}
                variant={selectedCategory === cat ? "primary" : "secondary"}
                onClick={() => setSelectedCategory(cat)}
                className="gap-2"
              >
                <config.icon className="h-4 w-4" />
                {config.label}
              </Button>
            );
          })}
        </div>

        {/* Events List */}
        <div className="space-y-6">
          {filteredEvents.map((event, index) => {
            const config = categoryConfig[event.category];
            return (
              <article
                key={event.id}
                className="card-nature overflow-hidden animate-fade-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="flex flex-col gap-6 lg:flex-row items-start">
                  {/* Date Badge */}
                  <div className="shrink-0 text-center lg:w-24">
                    <div className="inline-flex flex-col rounded-lg bg-primary px-4 py-3 text-primary-foreground">
                      <span className="text-2xl font-bold">
                        {new Date(event.date).getDate()}
                      </span>
                      <span className="text-xs uppercase">
                        {new Date(event.date).toLocaleDateString("en-GB", {
                          month: "short",
                        })}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${config.color}`}
                      >
                        <config.icon className="h-3 w-3" />
                        {config.label}
                      </span>
                    </div>

                    <h2 className="font-display text-xl font-bold text-foreground lg:text-2xl">
                      {event.title}
                    </h2>

                    <p className="text-muted-foreground">{event.description}</p>

                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {event.time}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {event.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Ticket className="h-4 w-4" />
                        {event.price}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <span className="text-sm text-primary font-medium">
                        {event.spots} spots remaining
                      </span>
                      <Button
                        onClick={() => handleBook(event.title)}
                        className="gap-2"
                      >
                        Subscribe to attend
                        <Ticket className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Subscription CTA - After events list */}
        <section className="mt-16 text-center bg-primary-dark text-white rounded-xl p-12">
          <h2 className="text-3xl font-bold mb-4">
            Subscribe for Exclusive Benefits
          </h2>
          <p className="text-xl mb-6 opacity-90">
            Get 20% off admission and priority booking for all events
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/login?redirect=voucher"
              className="btn bg-white text-primary hover:bg-gray-100 px-8 py-3 rounded-full font-bold"
            >
              Subscribe Now - It's Free!
            </Link>
          </div>
          <p className="text-sm mt-4 opacity-75">
            Already subscribed?{" "}
            <Link href="/login" className="underline">
              Sign in here
            </Link>
          </p>
        </section>

        {/* Empty State */}
        {filteredEvents.length === 0 && (
          <div className="py-16 text-center">
            <Calendar className="mx-auto h-16 w-16 text-muted-foreground/30" />
            <h3 className="mt-4 font-display text-xl font-bold text-foreground">
              No events in this category
            </h3>
            <p className="mt-2 text-muted-foreground">
              Check back soon or browse all events
            </p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => setSelectedCategory("all")}
            >
              View All Events
            </Button>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Events;
