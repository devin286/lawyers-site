import React from 'react';
import { Helmet } from 'react-helmet-async';
import { DirectAnswer } from '@/components/DirectAnswer';
import { IntakeForm } from '@/components/IntakeForm';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Phone, MapPin, Scale, Shield, Gavel, FileText, Users, HeartPulse } from 'lucide-react';
import { CONTACT_INFO } from '@/constants/contact';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';

const Home = () => {
    const schema = {
        "@context": "https://schema.org",
        "@type": "LegalService",
        "name": CONTACT_INFO.brandName,
        "image": "https://www.deangreer.com/logo.png",
        "@id": "https://www.deangreer.com",
        "url": "https://www.deangreer.com",
        "telephone": CONTACT_INFO.phone,
        "priceRange": "$$",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": CONTACT_INFO.locations.kingsport.address.split(',')[0],
            "addressLocality": "Kingsport",
            "addressRegion": "TN",
            "postalCode": "37664",
            "addressCountry": "US"
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": 36.5484,
            "longitude": -82.5618
        },
        "openingHoursSpecification": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday"
            ],
            "opens": "08:00",
            "closes": "17:00"
        },
        "sameAs": [
            CONTACT_INFO.social.facebook,
            CONTACT_INFO.social.youtube
        ]
    };

    return (
        <div className="min-h-screen bg-slate-50">
            <Helmet>
                <title>{CONTACT_INFO.brandName} | Bankruptcy, Criminal Defense, Family Law TN</title>
                <meta name="description" content={`Trusted Kingsport lawyers for Bankruptcy, Divorce, Criminal Defense, and Personal Injury. Get a free consultation with ${CONTACT_INFO.brandName}.`} />
                <script type="application/ld+json">
                    {JSON.stringify(schema)}
                </script>
            </Helmet>

            <Navigation />
            <main className="pt-20">

                {/* Hero Section */}
                <section className="relative bg-slate-900 text-white py-24 overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-10"></div>
                    <div className="container mx-auto px-4 relative z-10">
                        <div className="max-w-3xl">
                            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                                Legal Clarity in <span className="text-blue-300">Kingsport & Bristol</span>
                            </h1>
                            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
                                Navigating Tennessee law shouldn't be a mystery. We provide direct answers and aggressive representation for Bankruptcy, Disability, and Personal Injury cases in Washington County.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Button size="lg" className="text-lg px-8">
                                    Free Consultation
                                </Button>
                                <Link to="/#practice-areas">
                                    <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent border-white text-white hover:bg-white hover:text-slate-900">
                                        Practice Areas
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Trust Signals / Stats */}
                <section className="py-12 bg-white border-b border-slate-100">
                    <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div>
                            <div className="text-4xl font-bold text-primary mb-2">75+ Years</div>
                            <div className="text-slate-600">Combined Experience</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold text-primary mb-2">5,000+</div>
                            <div className="text-slate-600">Cases Handled</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold text-primary mb-2">98%</div>
                            <div className="text-slate-600">Client Satisfaction</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold text-primary mb-2">24/7</div>
                            <div className="text-slate-600">Support Available</div>
                        </div>
                    </div>
                </section>

                {/* Practice Areas Hub */}
                <section id="practice-areas" className="py-20 bg-slate-50">
                    <div className="container mx-auto px-4">
                        <div className="text-center max-w-2xl mx-auto mb-16">
                            <h2 className="text-3xl font-bold text-slate-900 mb-4">Practice Areas</h2>
                            <p className="text-slate-600">
                                Specialized legal representation for the issues that matter most to Kingsport and Bristol residents.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {/* Bankruptcy */}
                            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-slate-100">
                                <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                                    <FileText className="h-6 w-6 text-blue-600" />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-3">Bankruptcy</h3>
                                <p className="text-slate-600 mb-6">
                                    Stop creditor harassment and protect your assets under Chapter 7 or 13.
                                </p>
                                <DirectAnswer
                                    title="TN Exemptions 2025"
                                    answer="$5,000 Homestead (Single), $7.5k (Joint), $10k Personal Property."
                                />
                                <Link to="/bankruptcy" className="text-primary font-semibold hover:underline">Learn More &rarr;</Link>
                            </div>



                            {/* Personal Injury */}
                            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-slate-100">
                                <div className="h-12 w-12 bg-amber-100 rounded-lg flex items-center justify-center mb-6">
                                    <HeartPulse className="h-6 w-6 text-amber-600" />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-3">Personal Injury</h3>
                                <p className="text-slate-600 mb-6">
                                    Recover compensation for auto accidents, slips, and medical malpractice.
                                </p>
                                <DirectAnswer
                                    title="Statute of Limitations"
                                    answer="Tennessee has a strict 1-Year Statute of Limitations for personal injury claims."
                                />
                                <Link to="/personal-injury" className="text-primary font-semibold hover:underline">Learn More &rarr;</Link>
                            </div>



                            {/* Disability */}
                            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-slate-100">
                                <div className="h-12 w-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-6">
                                    <Scale className="h-6 w-6 text-indigo-600" />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-3">Disability</h3>
                                <p className="text-slate-600 mb-6">
                                    Fighting for your SSDI and SSI benefits when you can't work.
                                </p>
                                <DirectAnswer
                                    title="Approval Rates"
                                    answer="TN approval rate is ~33%, significantly lower than the national average."
                                />
                                <Link to="/disability" className="text-primary font-semibold hover:underline">Learn More &rarr;</Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Contact / Intake Section */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4">
                        <div className="flex flex-col lg:flex-row gap-16 items-start">
                            <div className="flex-1">
                                <h2 className="text-3xl font-bold text-slate-900 mb-6">
                                    Get the Legal Help You Need Today
                                </h2>
                                <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                                    Don't face the legal system alone. Our experienced attorneys are ready to fight for your rights.
                                    Fill out the form to get a free, confidential case evaluation.
                                </p>

                                <div className="space-y-6">
                                    <div className="flex items-start gap-4">
                                        <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                                            <MapPin className="h-5 w-5 text-primary" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-900">Visit Our Offices</h4>
                                            <div className="space-y-4 mt-2">
                                                <div>
                                                    <p className="font-semibold text-slate-700">Kingsport</p>
                                                    <p className="text-slate-600 text-sm mb-2">{CONTACT_INFO.locations.kingsport.address}</p>
                                                    <iframe
                                                        src="https://maps.google.com/maps?width=100%25&height=600&hl=en&q=2809%20E%20Center%20St,%20Kingsport,%20TN%2037664+(Dean%20Greer%20%26%20Associates)&t=&z=14&ie=UTF8&iwloc=B&output=embed"
                                                        width="100%"
                                                        height="150"
                                                        style={{ border: 0, borderRadius: '0.5rem' }}
                                                        allowFullScreen
                                                        loading="lazy"
                                                        referrerPolicy="no-referrer-when-downgrade"
                                                        title="Kingsport Office Map"
                                                    ></iframe>
                                                </div>
                                                <div>
                                                    <p className="font-semibold text-slate-700">Bristol</p>
                                                    <p className="text-slate-600 text-sm mb-2">{CONTACT_INFO.locations.bristol.address}</p>
                                                    <iframe
                                                        src="https://maps.google.com/maps?width=100%25&height=600&hl=en&q=2151%20Volunteer%20Parkway,%20Bristol,%20TN%2037620+(Dean%20Greer%20%26%20Associates)&t=&z=14&ie=UTF8&iwloc=B&output=embed"
                                                        width="100%"
                                                        height="150"
                                                        style={{ border: 0, borderRadius: '0.5rem' }}
                                                        allowFullScreen
                                                        loading="lazy"
                                                        referrerPolicy="no-referrer-when-downgrade"
                                                        title="Bristol Office Map"
                                                    ></iframe>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                                            <Phone className="h-5 w-5 text-primary" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-900">Call Us 24/7</h4>
                                            <p className="text-slate-600">{CONTACT_INFO.phone}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex-1 w-full">
                                <IntakeForm />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Other Areas We Serve Section */}
                <section className="py-16 bg-slate-50 border-t border-slate-200">
                    <div className="container mx-auto px-4 text-center">
                        <h3 className="text-2xl font-bold text-slate-900 mb-6">
                            Other Areas We Serve
                        </h3>
                        <div className="flex flex-wrap justify-center gap-4 text-slate-600">
                            <span>Bluff City</span>
                            <span className="text-slate-300">•</span>
                            <span>Elizabethton</span>
                            <span className="text-slate-300">•</span>
                            <span>Piney Flats</span>
                            <span className="text-slate-300">•</span>
                            <span>Gray</span>
                            <span className="text-slate-300">•</span>
                            <span>Jonesborough</span>
                            <span className="text-slate-300">•</span>
                            <span>Mount Carmel</span>
                            <span className="text-slate-300">•</span>
                            <span>Sullivan County</span>
                            <span className="text-slate-300">•</span>
                            <span>Washington County</span>
                        </div>
                    </div>
                </section>

            </main>
            <Footer />
        </div>
    );
};

export default Home;
