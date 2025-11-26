"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import AboutPhoneTimeline from '@/components/sections/about/AboutPhoneTimeline';
import FeatureCardEight from '@/components/sections/feature/FeatureCardEight';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TeamCardThree from '@/components/sections/team/TeamCardThree';
import TestimonialCardThree from '@/components/sections/testimonial/TestimonialCardThree';
import SocialProofTwo from '@/components/sections/socialProof/SocialProofTwo';
import ContactCenterForm from '@/components/sections/contact/ContactCenterForm';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import { Lightbulb, Target, Zap, Star, Users, MessageCircle, Linkedin, Twitter, Globe } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-bubble"
      defaultTextAnimation="reveal-blur"
      borderRadius="pill"
      contentWidth="small"
      sizing="medium"
      background="fluid"
      cardStyle="glass-elevated"
      primaryButtonStyle="radial-glow"
      secondaryButtonStyle="outline"
      showBlurBottom={true}
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="TechShop"
          navItems={[
            { name: "About", id: "about" },
            { name: "Portfolio", id: "portfolio" },
            { name: "Team", id: "team" },
            { name: "Insights", id: "blog" },
            { name: "Contact", id: "contact" }
          ]}
          button={{
            text: "Get in Touch",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplit
          title="Shape Tomorrow's Technology Today"
          description="TechShop is a Milan-based venture capital fund investing in transformative technology companies. We provide capital, expertise, and networks to founders building the future."
          tag="Venture Capital"
          tagIcon={Lightbulb}
          buttons={[
            { text: "View Portfolio", href: "portfolio" },
            { text: "Pitch Your Idea", href: "contact" }
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35yrpe4kav0x1CwIekFPdRxiVfn/uploaded-1764143693103-sqr8z3hn.jpg"
          imageAlt="Venture capital investment team meeting"
          imagePosition="right"
        />
      </div>

      <div id="about" data-section="about">
        <AboutPhoneTimeline
          tag="About TechShop"
          title="Building Europe's Tech Future from Milan"
          description="We believe in bold entrepreneurs tackling hard problems with technology. Since 2018, TechShop has invested in 45+ companies across AI, fintech, SaaS, and enterprise software, with cumulative valuations exceeding 2 billion euros."
          tagIcon={Target}
          phoneOne={{
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35yrpe4kav0x1CwIekFPdRxiVfn/uploaded-1764143693558-av89gk02.jpg",
            imageAlt: "Investment portfolio dashboard"
          }}
          phoneTwo={{
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35yrpe4kav0x1CwIekFPdRxiVfn/uploaded-1764143694281-tq87ywe6.jpg",
            imageAlt: "Startup metrics and growth tracking"
          }}
          buttons={[
            { text: "Learn More", href: "#" }
          ]}
        />
      </div>

      <div id="process" data-section="process">
        <FeatureCardEight
          title="Our Investment Process"
          description="We combine rigorous due diligence with hands-on support to help founders succeed."
          tag="How We Work"
          tagIcon={Zap}
          textboxLayout="default"
          features={[
            {
              id: 1,
              title: "Research & Discovery",
              description: "We identify market opportunities and promising founders through our network and market research.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35yrpe4kav0x1CwIekFPdRxiVfn/uploaded-1764143695013-ft28vj1b.jpg",
              imageAlt: "Research and market analysis"
            },
            {
              id: 2,
              title: "Evaluation & Diligence",
              description: "Deep dive into business model, team, market size, and technology to ensure strategic fit.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35yrpe4kav0x1CwIekFPdRxiVfn/uploaded-1764143695545-frtdphj5.jpg",
              imageAlt: "Business evaluation process"
            },
            {
              id: 3,
              title: "Investment & Support",
              description: "We deploy capital and immediately engage our team to drive growth and strategic initiatives.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35yrpe4kav0x1CwIekFPdRxiVfn/uploaded-1764143696205-j01u6b1k.jpg",
              imageAlt: "Investment funding"
            },
            {
              id: 4,
              title: "Scale & Exit",
              description: "Guide portfolio companies through growth milestones, subsequent funding, and exit opportunities.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35yrpe4kav0x1CwIekFPdRxiVfn/uploaded-1764143696955-d87917l1.jpg",
              imageAlt: "Mentorship and support"
            }
          ]}
        />
      </div>

      <div id="portfolio" data-section="portfolio">
        <ProductCardOne
          title="Featured Portfolio Companies"
          description="A selection of the innovative companies we've backed. Each represents the future of technology."
          tag="Portfolio"
          tagIcon={Star}
          textboxLayout="default"
          animationType="slide-up"
          gridVariant="two-columns-alternating-heights"
          products={[
            {
              id: "1",
              name: "DataMind AI",
              price: "Series B",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35yrpe4kav0x1CwIekFPdRxiVfn/uploaded-1764143697605-img9knge.jpg",
              imageAlt: "DataMind AI enterprise platform"
            },
            {
              id: "2",
              name: "PayFlow",
              price: "Series A",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35yrpe4kav0x1CwIekFPdRxiVfn/uploaded-1764143698313-skj174dq.jpg",
              imageAlt: "PayFlow fintech solution"
            },
            {
              id: "3",
              name: "CloudSync Pro",
              price: "Growth",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35yrpe4kav0x1CwIekFPdRxiVfn/uploaded-1764143699429-ew4ftqxd.jpg",
              imageAlt: "CloudSync Pro SaaS platform"
            },
            {
              id: "4",
              name: "NeuralTech",
              price: "Series A",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35yrpe4kav0x1CwIekFPdRxiVfn/uploaded-1764143700234-0u68f1p7.jpg",
              imageAlt: "NeuralTech ML solutions"
            }
          ]}
        />
      </div>

      <div id="team" data-section="team">
        <TeamCardThree
          title="Meet Our Team"
          description="Experienced founders and investors guiding the next generation of tech innovators."
          tag="Leadership"
          tagIcon={Users}
          textboxLayout="default"
          animationType="slide-up"
          members={[
            {
              id: "1",
              name: "Marco Rossi",
              role: "Founding Partner",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35yrpe4kav0x1CwIekFPdRxiVfn/uploaded-1764143700744-azqjno8c.jpg",
              imageAlt: "Marco Rossi",
              socialLinks: [
                { icon: Linkedin, url: "https://linkedin.com" },
                { icon: Twitter, url: "https://twitter.com" }
              ]
            },
            {
              id: "2",
              name: "Sofia Bianchi",
              role: "General Partner, Tech",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35yrpe4kav0x1CwIekFPdRxiVfn/uploaded-1764143701387-uehlwg55.jpg",
              imageAlt: "Sofia Bianchi",
              socialLinks: [
                { icon: Linkedin, url: "https://linkedin.com" },
                { icon: Twitter, url: "https://twitter.com" }
              ]
            },
            {
              id: "3",
              name: "Giulia Ferrari",
              role: "General Partner, Operations",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35yrpe4kav0x1CwIekFPdRxiVfn/uploaded-1764143702185-0azf2v89.jpg",
              imageAlt: "Giulia Ferrari",
              socialLinks: [
                { icon: Linkedin, url: "https://linkedin.com" },
                { icon: Globe, url: "https://techshop.it" }
              ]
            },
            {
              id: "4",
              name: "Andrea Greco",
              role: "Investment Partner",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35yrpe4kav0x1CwIekFPdRxiVfn/uploaded-1764143700744-azqjno8c.jpg",
              imageAlt: "Andrea Greco",
              socialLinks: [
                { icon: Linkedin, url: "https://linkedin.com" }
              ]
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardThree
          title="What Founders Say"
          description="Real feedback from the entrepreneurs we've invested in."
          tag="Testimonials"
          tagIcon={MessageCircle}
          textboxLayout="default"
          animationType="slide-up"
          testimonials={[
            {
              id: "1",
              name: "Elena Conti",
              handle: "@elenactech",
              testimonial: "TechShop didn't just invest capital—they brought strategic expertise and an incredible network that accelerated our growth. The team at TechShop became true partners in our journey.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35yrpe4kav0x1CwIekFPdRxiVfn/uploaded-1764143703127-iuw1dqca.jpg",
              imageAlt: "Elena Conti, CEO"
            },
            {
              id: "2",
              name: "Luca Marino",
              handle: "@lucamarinodev",
              testimonial: "From day one, TechShop understood our vision and provided the right introductions and guidance. They're investors who actually understand technology and the startup landscape.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35yrpe4kav0x1CwIekFPdRxiVfn/uploaded-1764143703846-xadougp1.jpg",
              imageAlt: "Luca Marino, Founder"
            },
            {
              id: "3",
              name: "Francesca Lombardi",
              handle: "@fralombardi",
              testimonial: "The support extended far beyond capital. Marco and the team helped us navigate product-market fit, scaling challenges, and investor relations. That hands-on approach made all the difference.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35yrpe4kav0x1CwIekFPdRxiVfn/uploaded-1764143704492-dyxpkbs8.jpg",
              imageAlt: "Francesca Lombardi, CEO"
            },
            {
              id: "4",
              name: "Paolo Rizzo",
              handle: "@paolorizzo",
              testimonial: "TechShop backed us at a crucial moment and believed in our vision when others hesitated. Their network opened doors we couldn't have opened alone.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35yrpe4kav0x1CwIekFPdRxiVfn/uploaded-1764143705161-p1g2c2l7.jpg",
              imageAlt: "Paolo Rizzo, Founder"
            }
          ]}
        />
      </div>

      <div id="socialproof" data-section="socialproof">
        <SocialProofTwo
          title="Trusted by Leading Tech Companies"
          description="Our portfolio companies span multiple industries and stages of growth."
          tag="Portfolio Diversity"
          textboxLayout="default"
          logos={[
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35yrpe4kav0x1CwIekFPdRxiVfn/uploaded-1764143705847-1wjz8jh3.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35yrpe4kav0x1CwIekFPdRxiVfn/uploaded-1764143706540-kv8v4qyd.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35yrpe4kav0x1CwIekFPdRxiVfn/uploaded-1764143707018-wzuowsb3.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35yrpe4kav0x1CwIekFPdRxiVfn/uploaded-1764143707681-27xadqra.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35yrpe4kav0x1CwIekFPdRxiVfn/uploaded-1764143708211-ovdmq306.jpg"
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenterForm
          title="Let's Talk About Your Vision"
          description="Whether you're a founder seeking funding or an investor interested in our fund, we'd love to hear from you."
          inputs={[
            { name: "name", type: "text", placeholder: "Your Name", required: true },
            { name: "email", type: "email", placeholder: "Email Address", required: true },
            { name: "company", type: "text", placeholder: "Company or Project Name", required: false },
            { name: "type", type: "text", placeholder: "Founder / Investor / Other", required: false }
          ]}
          textarea={{
            name: "message",
            placeholder: "Tell us about your opportunity or interest...",
            rows: 5,
            required: true
          }}
          buttonText="Send Message"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="TechShop"
          columns={[
            {
              items: [
                { label: "About", href: "about" },
                { label: "Portfolio", href: "portfolio" },
                { label: "Team", href: "team" }
              ]
            },
            {
              items: [
                { label: "Contact", href: "contact" },
                { label: "Terms", href: "terms" },
                { label: "Privacy", href: "privacy" }
              ]
            },
            {
              items: [
                { label: "LinkedIn", href: "https://linkedin.com/company/techshop" },
                { label: "Twitter", href: "https://twitter.com/techshop" },
                { label: "Email", href: "mailto:hello@techshop.it" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}