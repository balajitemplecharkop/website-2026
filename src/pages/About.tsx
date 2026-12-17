import { Link } from "wouter";
import { Helmet } from "react-helmet-async";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Heart,
  Utensils,
  Users,
  Clock,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  BookOpen,
  Hammer,
  Calendar,
  Sparkles,
} from "lucide-react";

const values = [
  {
    icon: Sparkles,
    title: "Devotion",
    description:
      "Daily poojas, archana, abhishekam, and utsavams performed with traditional Vedic rituals to invoke the blessings of Lord Balaji and Goddess Padmavati.",
    color: "bg-deep-saffron",
  },
  {
    icon: Heart,
    title: "Seva",
    description:
      "Over 36 sacred sevas that allow devotees to participate in temple worship and receive the grace of the Lord through selfless offering.",
    color: "bg-peacock-green",
  },
  {
    icon: Utensils,
    title: "Annadanam",
    description:
      "Free meals served every day to the needy and underprivileged, because feeding the hungry is considered the highest form of worship.",
    color: "bg-deep-saffron",
  },
  {
    icon: Users,
    title: "Community",
    description:
      "A welcoming spiritual family that celebrates festivals together, supports one another, and grows in faith and compassion.",
    color: "bg-peacock-green",
  },
];

const offerings = [
  {
    icon: Heart,
    title: "Temple Sevas & Poojas",
    description:
      "Book archana, abhishekam, kalyana utsavam, and other sacred sevas performed by our temple priests.",
    link: "/seva",
    linkLabel: "Explore Sevas",
  },
  {
    icon: Utensils,
    title: "Daily Annadanam",
    description:
      "Contribute towards free meals for children and families in need. Every meal is an act of love and devotion.",
    link: "/annadanam",
    linkLabel: "Support Annadanam",
  },
  {
    icon: Hammer,
    title: "Temple Development",
    description:
      "Help us expand and beautify our sacred space so that more devotees can experience the divine presence of Lord Balaji.",
    link: "/development",
    linkLabel: "View Development",
  },
  {
    icon: Calendar,
    title: "Events & Festivals",
    description:
      "Stay updated on upcoming utsavams, ekadashi vratams, and special celebrations at the temple.",
    link: "/calendar",
    linkLabel: "View Calendar",
  },
];

const stats = [
  { value: "Since 1998", label: "Serving Devotees" },
  { value: "36+", label: "Sevas & Poojas" },
  { value: "Daily", label: "Annadanam" },
  { value: "250,000+", label: "Devotees Blessed" },
];

export default function About() {
  return (
    <>
      <Helmet>
        <title>About Us - TIRUPATI BALAJI TEMPLE CHARKOP SANSTHAN</title>
        <meta
          name="description"
          content="Learn about TIRUPATI BALAJI TEMPLE CHARKOP SANSTHAN (Balaji Mandir Charkop) — a spiritual home in Kandivali West, Mumbai, serving devotees since 1998 through daily Annadanam, sacred sevas, and community service."
        />
        <meta property="og:title" content="About Us - TIRUPATI BALAJI TEMPLE CHARKOP SANSTHAN" />
        <meta
          property="og:description"
          content="Learn about TIRUPATI BALAJI TEMPLE CHARKOP SANSTHAN (Balaji Mandir Charkop) — a spiritual home in Kandivali West, Mumbai, serving devotees since 1998 through daily Annadanam, sacred sevas, and community service."
        />
        <meta
          property="og:image"
          content="https://tirupathibalajitemplecharkop.com/images/Tirupati_Balaji_Temple_d486b6408b.webp"
        />
        <meta property="og:site_name" content="Balaji Mandir Charkop" />
        <meta property="og:locale" content="en_IN" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://tirupathibalajitemplecharkop.com/about" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About Us - TIRUPATI BALAJI TEMPLE CHARKOP SANSTHAN" />
        <meta
          name="twitter:description"
          content="Learn about TIRUPATI BALAJI TEMPLE CHARKOP SANSTHAN (Balaji Mandir Charkop) — a spiritual home in Kandivali West, Mumbai, serving devotees since 1998 through daily Annadanam, sacred sevas, and community service."
        />
        <meta
          name="twitter:image"
          content="https://tirupathibalajitemplecharkop.com/images/Tirupati_Balaji_Temple_d486b6408b.webp"
        />
        <meta name="theme-color" content="#eab308" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://tirupathibalajitemplecharkop.com/about" />
        <link rel="icon" type="image/webp" href="/images/pngtree-balaji-tilak-png-image_6538668.webp" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/images/pngtree-balaji-tilak-png-image_6538668.webp"
        />
        <script type="application/ld+json">{`
          {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            "name": "About TIRUPATI BALAJI TEMPLE CHARKOP SANSTHAN",
            "url": "https://tirupathibalajitemplecharkop.com/about",
            "mainEntity": {
              "@type": "HinduTemple",
              "name": "Balaji Mandir Charkop",
              "alternateName": "TIRUPATI BALAJI TEMPLE CHARKOP SANSTHAN",
              "description": "A spiritual home in Kandivali West, Mumbai, serving devotees since 1998 through daily Annadanam, sacred sevas, and community service.",
              "image": "https://tirupathibalajitemplecharkop.com/images/Tirupati_Balaji_Temple_d486b6408b.webp",
              "foundingDate": "1998",
              "telephone": "+91-9920716663",
              "email": "contact@tirupatibalajitemplecharkop.com",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "3-289, Priyadarshini Vidyamandir Marg, opp. Priyadarshani School, Shivkrupa CHS, Sector 7, Kandivali West",
                "addressLocality": "Mumbai",
                "addressRegion": "Maharashtra",
                "postalCode": "400067",
                "addressCountry": "IN"
              },
              "url": "https://tirupathibalajitemplecharkop.com/"
            }
          }
        `}</script>
      </Helmet>

      <div className="pt-20">
        {/* Hero */}
        <section className="relative py-20 md:py-28 overflow-hidden" aria-label="About Us">
          <img
            src="/images/Tirupati_Balaji_Temple_d486b6408b.webp"
            alt="Tirupati Balaji Temple Charkop"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, hsla(15, 24%, 24%, 0.95) 0%, hsla(15, 24%, 24%, 0.85) 55%, hsla(15, 24%, 24%, 0.6) 100%)",
            }}
          />
          <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <Badge className="mb-4 bg-deep-saffron text-white shadow-lg">About Us</Badge>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight drop-shadow-lg">
              TIRUPATI BALAJI TEMPLE CHARKOP SANSTHAN
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              A sacred home of Lord Balaji in Charkop, Kandivali West — serving devotees with
              devotion, seva, and compassion since 1998.
            </p>
          </div>
        </section>

        {/* Stats */}
        <section className="bg-white border-b border-light-saffron" aria-label="Our Journey in Numbers">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl md:text-3xl font-extrabold text-deep-saffron">
                    {stat.value}
                  </div>
                  <div className="text-xs md:text-sm text-deep-brown/70 uppercase tracking-wider mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-16 bg-spiritual-beige" aria-label="Our Story">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl md:text-4xl font-bold text-deep-brown mb-6">Our Story</h2>
              <div className="space-y-4 text-deep-brown/80 leading-relaxed">
                <p>
                  <strong>TIRUPATI BALAJI TEMPLE CHARKOP SANSTHAN</strong> (Balaji Mandir Charkop) was
                  established in 1998 in Sector 7, Kandivali West, Mumbai, as a place where devotees
                  could experience the divine blessings of Lord Balaji close to home.
                </p>
                <p>
                  The temple was born from the unwavering faith and divine calling of our revered
                  Guruji, whose extraordinary journey from a near-death experience to building a
                  Balaji temple in Mumbai is a living testament to devotion and perseverance.
                </p>
                <p>
                  What began as a small plot of land has grown into a vibrant spiritual centre. Today,
                  the temple is a sanctuary of peace and service — echoing with daily chants, aartis,
                  and the joyful sounds of devotees gathered in worship.
                </p>
                <p>
                  Guided by the belief that service to humanity is service to God, the Sansthan serves
                  free meals through Annadanam every day and welcomes everyone to participate in its
                  sacred sevas and community programs.
                </p>
              </div>
              <div className="mt-8">
                <Link href="/guruji">
                  <Button className="bg-deep-saffron hover:bg-[hsl(25,80%,54%)] text-white rounded-xl font-bold shadow-spiritual py-3 px-6">
                    <BookOpen className="mr-2 h-5 w-5" />
                    Read Guruji&apos;s Story
                  </Button>
                </Link>
              </div>
            </div>
            <div className="order-1 lg:order-2 flex justify-center">
              <img
                src="/images/12.webp"
                alt="Balaji Mandir Charkop temple"
                className="w-full max-w-md rounded-2xl shadow-spiritual object-cover"
                loading="lazy"
                width="500"
                height="600"
              />
            </div>
          </div>
        </section>

        {/* Mission & Values */}
        <section className="py-16 bg-white" aria-label="Our Mission and Values">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-deep-brown mb-4">
                Our Mission &amp; Values
              </h2>
              <p className="text-lg text-deep-brown/70 max-w-3xl mx-auto">
                Rooted in devotion to Lord Balaji, we strive to nurture spiritual growth and serve
                the community with love and humility.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value) => (
                <Card key={value.title} className="bg-cream shadow-spiritual border border-light-saffron">
                  <CardContent className="p-6 text-center flex flex-col items-center">
                    <div
                      className={`w-12 h-12 rounded-full ${value.color} flex items-center justify-center mb-4`}
                    >
                      <value.icon className="text-white w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-deep-brown mb-2">{value.title}</h3>
                    <p className="text-sm text-deep-brown/75 leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* What We Offer */}
        <section className="py-16 bg-spiritual-beige" aria-label="What We Offer">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-deep-brown mb-4">What We Offer</h2>
              <p className="text-lg text-deep-brown/70 max-w-3xl mx-auto">
                There are many ways to participate in the life of the temple and receive the grace of
                Lord Balaji.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              {offerings.map((offering) => (
                <Card key={offering.title} className="bg-white shadow-spiritual border border-light-saffron">
                  <CardContent className="p-6 flex flex-col h-full">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-11 h-11 rounded-full bg-light-saffron flex items-center justify-center flex-shrink-0">
                        <offering.icon className="text-deep-saffron w-5 h-5" />
                      </div>
                      <h3 className="text-xl font-bold text-deep-brown">{offering.title}</h3>
                    </div>
                    <p className="text-deep-brown/75 leading-relaxed mb-5 flex-1">
                      {offering.description}
                    </p>
                    <Link href={offering.link}>
                      <span className="inline-flex items-center text-peacock-green hover:text-[hsl(25,80%,60%)] font-semibold cursor-pointer transition-spiritual">
                        {offering.linkLabel}
                        <ArrowRight className="ml-1 h-4 w-4" />
                      </span>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Visit Us */}
        <section className="py-16 bg-white" aria-label="Visit Us">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-deep-brown mb-4">Visit Us</h2>
              <p className="text-lg text-deep-brown/70 max-w-2xl mx-auto">
                We warmly welcome you and your family to seek the blessings of Lord Balaji.
              </p>
            </div>
            <div className="grid lg:grid-cols-2 gap-8 items-stretch">
              {/* Temple Info */}
              <Card className="bg-cream shadow-spiritual border border-light-saffron">
                <CardContent className="p-6 sm:p-8 space-y-6">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <MapPin className="h-5 w-5 text-deep-saffron flex-shrink-0" />
                      <h3 className="text-lg font-bold text-deep-brown">Temple Address</h3>
                    </div>
                    <p className="text-deep-brown/80 leading-relaxed">
                      <span className="font-semibold text-deep-brown">
                        TIRUPATI BALAJI TEMPLE CHARKOP SANSTHAN
                      </span>
                      <br />
                      3-289, Priyadarshini Vidyamandir Marg,
                      <br />
                      opp. Priyadarshani School, Shivkrupa CHS,
                      <br />
                      Sector 7, Kandivali West,
                      <br />
                      Mumbai, Maharashtra 400067
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <Clock className="h-5 w-5 text-deep-saffron flex-shrink-0" />
                      <h3 className="text-lg font-bold text-deep-brown">Darshan Timings</h3>
                    </div>
                    <table className="w-full text-sm text-deep-brown/80">
                      <tbody>
                        <tr>
                          <td className="font-medium py-1">Monday – Friday</td>
                          <td className="pl-4 py-1">7:00 AM – 9:00 PM</td>
                        </tr>
                        <tr>
                          <td className="font-medium py-1">Saturday</td>
                          <td className="pl-4 py-1">7:00 AM – 9:00 PM</td>
                        </tr>
                        <tr>
                          <td className="font-medium py-1">Sunday</td>
                          <td className="pl-4 py-1">6:00 AM – 10:00 PM</td>
                        </tr>
                      </tbody>
                    </table>
                    <p className="text-deep-brown/70 text-sm mt-2">
                      Join us for morning and evening aarti and daily poojas.
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <Phone className="h-5 w-5 text-deep-saffron flex-shrink-0" />
                      <h3 className="text-lg font-bold text-deep-brown">Get in Touch</h3>
                    </div>
                    <div className="space-y-2 text-sm text-deep-brown/80">
                      <p className="flex items-start gap-2">
                        <Phone className="h-4 w-4 text-deep-saffron mt-0.5 flex-shrink-0" />
                        <a href="tel:9920716663" className="hover:underline">
                          9920716663
                        </a>
                      </p>
                      <p className="flex items-start gap-2 break-all">
                        <Mail className="h-4 w-4 text-deep-saffron mt-0.5 flex-shrink-0" />
                        <a
                          href="mailto:contact@tirupatibalajitemplecharkop.com"
                          className="hover:underline"
                        >
                          contact@tirupatibalajitemplecharkop.com
                        </a>
                      </p>
                      <div className="pt-2">
                        <Link href="/contact">
                          <span className="inline-flex items-center text-peacock-green hover:text-[hsl(25,80%,60%)] font-semibold cursor-pointer transition-spiritual">
                            Contact Us
                            <ArrowRight className="ml-1 h-4 w-4" />
                          </span>
                        </Link>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <Button
                      className="bg-deep-saffron hover:bg-[hsl(25,80%,54%)] text-white flex-1 px-5 py-3"
                      asChild
                    >
                      <a
                        href="https://maps.app.goo.gl/LbLVkhpMhC4oAaRd9"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MapPin className="mr-2 h-4 w-4" />
                        Get Directions
                      </a>
                    </Button>
                    <Button
                      variant="outline"
                      className="border-peacock-green text-peacock-green hover:bg-[hsl(174,100%,24%)] hover:text-white flex-1 px-5 py-3"
                      asChild
                    >
                      <a href="tel:9920716663">
                        <Phone className="mr-2 h-4 w-4" />
                        Call Now
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Google Map */}
              <Card className="bg-light-green shadow-spiritual border border-light-saffron rounded-3xl overflow-hidden relative flex min-h-[420px]">
                <div className="bg-peacock-green text-white px-4 py-1 rounded-full shadow text-sm font-semibold absolute top-4 right-4 z-10">
                  Find Us Here
                </div>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d19484.32628345523!2d72.83089!3d19.223041!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b134352dddb7%3A0xb2b600c33698fb2f!2sShree%20Balaji%20Mandir!5e1!3m2!1sen!2sin!4v1752331114486!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0, width: "100%", minHeight: "420px" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Tirupati Balaji Temple Charkop Location"
                />
              </Card>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section
          className="py-16 text-white"
          style={{
            background:
              "linear-gradient(90deg, hsl(25, 80%, 60%) 0%, hsl(15, 24%, 24%) 100%)",
          }}
          aria-label="Support the Temple"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Be Part of Our Mission</h2>
            <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
              Every act of seva and every meal shared carries forward Guruji&apos;s vision of faith,
              service, and compassion. Join us in serving the community.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/annadanam">
                <Button className="w-full sm:w-auto bg-white text-deep-brown hover:bg-white/90 rounded-xl font-bold py-3 px-6 shadow-lg">
                  <Utensils className="mr-2 h-5 w-5" />
                  Donate Annadanam
                </Button>
              </Link>
              <Link href="/seva">
                <Button
                  variant="outline"
                  className="w-full sm:w-auto border-2 border-white text-white bg-transparent hover:bg-white hover:text-[hsl(15,24%,24%)] rounded-xl font-bold py-3 px-6"
                >
                  <Heart className="mr-2 h-5 w-5" />
                  Book a Seva
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
