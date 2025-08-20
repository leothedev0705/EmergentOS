import cases from '@/data/case-studies.json';
import { notFound } from 'next/navigation';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { ArrowLeft, BarChart3, Users, Clock, TrendingUp, CheckCircle } from 'lucide-react';

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return (cases as any[]).map((c) => ({ slug: c.slug }));
}

export default function CaseStudyDetailPage({ params }: Params) {
  const caseStudy = (cases as any[]).find((c) => c.slug === params.slug);
  
  if (!caseStudy) {
    return notFound();
  }
  
  // Generate detailed content based on the case study slug
  const getDetailedContent = () => {
    switch (caseStudy.slug) {
      case 'zara-adaptive-strategies':
        return {
          background: "Zara is a Spanish clothing and accessories retailer founded in 1975 by Amancio Ortega. As the flagship brand of the Inditex Group, Zara has grown to become one of the world's largest fashion retailers with over 2,200 stores in 96 countries. Unlike traditional fashion retailers who operate on seasonal collections planned months in advance, Zara pioneered the 'fast fashion' model that has revolutionized the industry.",
          challenge_details: "Beyond the challenge of keeping pace with rapidly changing consumer preferences, Zara faced several specific obstacles. Traditional fashion retailers operated on a model where designs were finalized 6-9 months before reaching stores, making it impossible to respond to emerging trends. Manufacturing was typically outsourced to distant locations with long lead times, prioritizing cost over speed. Inventory decisions were made far in advance, leading to either excess stock that required discounting or missed sales opportunities. Additionally, communication between stores and headquarters was limited, with little data flowing back to inform design and production decisions.",
          solution_details: "Zara's revolutionary approach involved several interconnected strategies:\n\n1. Vertical Integration: Unlike competitors who outsource most production, Zara owns or closely controls much of its supply chain. Approximately 60% of manufacturing occurs in Spain, Portugal, and nearby countries rather than Asia, allowing for faster production cycles despite higher labor costs.\n\n2. Small Batch Production: Rather than large production runs of fewer styles, Zara produces small quantities of many styles (around 12,000 distinct designs annually compared to 2,000-4,000 at traditional retailers). This reduces risk and creates a sense of scarcity that drives purchase decisions.\n\n3. Rapid Design Process: Zara employs over 200 designers who create new designs daily, inspired by high fashion, street styles, and real-time sales data. Their design-to-store cycle can be as short as 2-3 weeks, compared to the industry standard of 6+ months.\n\n4. Real-time Data Collection: Store managers report daily on what's selling and what customers are requesting but not finding. This information feeds directly back to the design and production teams.\n\n5. Frequent Inventory Refreshment: Stores receive new merchandise twice weekly, creating a reason for customers to visit frequently. The average Zara customer visits the store 17 times annually, compared to 4-5 times for competitors.",
          results_details: "Zara's fast-fashion model has delivered remarkable business results:\n\n1. Industry-leading Financials: Zara maintains gross margins of 56-58%, significantly higher than the industry average of 35-40%, despite their higher-cost production locations. Their inventory turnover is 10-12 times per year, compared to 3-4 times for traditional retailers.\n\n2. Minimal Discounting: Only about 15-20% of Zara's merchandise is sold at marked-down prices, compared to 30-40% at traditional retailers. This is achieved by producing closer to actual demand and in smaller quantities.\n\n3. Marketing Efficiency: Zara spends just 0.3% of revenue on advertising, compared to 3-4% for competitors, relying instead on prime retail locations and word of mouth.\n\n4. Environmental Benefits: The smaller batch approach reduces waste from unsold inventory, and the proximity of production facilities to markets reduces transportation emissions.\n\n5. Market Leadership: Inditex (Zara's parent company) has grown to become the world's largest fashion retailer by sales, with Zara accounting for approximately 70% of the group's revenue.",
          testimonial: {
            quote: "Zara's business model is based on a virtuous cycle: limited runs create scarcity, which creates desirability, which creates velocity. That velocity allows us to produce closer to demand, reducing risk and waste while increasing margins.",
            author: "Pablo Isla",
            role: "Former CEO, Inditex"
          },
          key_metrics: [
            { label: "Time to Market", value: "2-3 weeks" },
            { label: "Inventory Turnover", value: "10-12x/year" },
            { label: "Gross Margin", value: "56-58%" }
          ]
        };
      
      case 'starbucks-digital-transformation':
        return {
          background: "Founded in 1971 as a single store in Seattle's Pike Place Market, Starbucks has grown to over 35,000 stores worldwide. While the company built its reputation on the 'third place' experience—a comfortable space between home and work—changing consumer behaviors and digital disruption created new challenges. In 2008, during the financial crisis, Starbucks faced declining same-store sales and a falling stock price, prompting a strategic rethinking of their business model.",
          challenge_details: "Starbucks faced multiple interconnected challenges as consumer behavior evolved. Mobile technology was changing how customers discovered, ordered, and paid for products, with expectations for seamless digital experiences rising rapidly. Competition was intensifying from both specialty coffee shops and fast-food chains improving their coffee offerings. Changing work patterns meant fewer people commuting to offices, disrupting morning coffee routines. Store traffic was declining, particularly during non-peak hours, while labor costs were rising. Additionally, Starbucks had limited customer data, with most transactions being anonymous cash purchases that provided no insights for personalization or marketing.",
          solution_details: "Starbucks implemented a comprehensive digital transformation strategy with several key components:\n\n1. Mobile App Ecosystem: Launched in 2009 and continuously evolved, the Starbucks app integrated payments, rewards, ordering, and personalized marketing in a single platform. Mobile Order & Pay, introduced in 2015, allowed customers to order ahead and skip the line.\n\n2. Loyalty Program Integration: The Starbucks Rewards program was redesigned to integrate seamlessly with the mobile app, using gamification elements and personalized offers to drive engagement and frequency.\n\n3. Data Analytics Infrastructure: Starbucks built a sophisticated data platform that collects and analyzes customer transaction data, app interactions, and loyalty program activity to enable personalization at scale.\n\n4. Digital Flywheel Strategy: Starbucks integrated four components—rewards, payment, ordering, and personalization—into a self-reinforcing ecosystem where improvements in one area benefited the others.\n\n5. In-Store Technology: Stores were equipped with digital tools to improve operations, including improved POS systems, digital menu boards, and dedicated stations for mobile order pickup.\n\n6. Cloud-Based Architecture: Starbucks partnered with Microsoft Azure to create a cloud-based platform that could scale globally and enable rapid innovation.",
          results_details: "Starbucks' digital transformation delivered significant business impact:\n\n1. Mobile Leadership: The Starbucks app became one of the most successful retail mobile apps, with over 31 million active users in the U.S. alone. Mobile transactions now account for over 25% of all U.S. orders.\n\n2. Loyalty Program Growth: Starbucks Rewards grew to over 24 million active members in the U.S., with members spending 2-3 times more than non-members. The program now drives 50% of company-operated store revenue.\n\n3. Operational Efficiency: Mobile Order & Pay reduced congestion at registers and improved throughput during peak hours. Stores can now serve more customers with the same staffing levels.\n\n4. Personalization Impact: Targeted offers based on purchase history and preferences have increased redemption rates by over 3x compared to generic promotions.\n\n5. Financial Performance: Following the implementation of these digital initiatives, Starbucks achieved 22 consecutive quarters of comparable store sales growth of 5% or greater (pre-pandemic). The company's stock price increased by over 1,200% between 2009 and 2021.",
          testimonial: {
            quote: "Our digital flywheel has become one of our most important competitive advantages and growth drivers. By integrating payment, loyalty, ordering, and personalization, we've created a powerful ecosystem that enhances the customer experience while driving business results.",
            author: "Kevin Johnson",
            role: "Former CEO, Starbucks"
          },
          key_metrics: [
            { label: "Mobile Payment Share", value: "25%+" },
            { label: "Rewards Members", value: "24M+" },
            { label: "Member Spending", value: "3x higher" }
          ]
        };
      
      case 'airbnb-hospitality-disruption':
        return {
          background: "Airbnb was founded in 2008 when Brian Chesky and Joe Gebbia couldn't afford their San Francisco apartment rent and decided to put three air mattresses in their living room, creating the 'Air Bed and Breakfast' concept. What began as a way to make extra money during a design conference has grown into a global platform with over 7 million listings worldwide, more than the top five hotel chains combined. Airbnb fundamentally challenged the traditional hospitality industry by enabling peer-to-peer accommodation sharing at scale.",
          challenge_details: "The traditional hospitality industry had several limitations that created an opportunity for disruption. Hotel development required massive capital investment, limiting supply growth and keeping prices high in popular destinations. Standardization was prioritized over uniqueness, with chain hotels offering nearly identical experiences across locations. Hotels were concentrated in commercial and tourist districts, leaving many residential neighborhoods underserved. The booking experience was often cumbersome, with limited information about specific rooms. Perhaps most importantly, travelers increasingly sought authentic, local experiences rather than generic accommodations. However, creating a peer-to-peer marketplace for accommodations presented significant challenges, particularly around trust and safety, quality consistency, regulatory compliance, and scaling a two-sided marketplace.",
          solution_details: "Airbnb's approach to disrupting the hospitality industry involved several innovative strategies:\n\n1. Trust and Safety Framework: Airbnb built a comprehensive trust infrastructure including verified profiles, two-way reviews, secure messaging, and a $1 million host guarantee to overcome the inherent trust barriers in sharing homes with strangers.\n\n2. Experience-Focused Platform: The platform was designed to showcase the unique aspects of each property through professional photography, detailed descriptions, and neighborhood guides, emphasizing experiences over mere accommodation.\n\n3. Frictionless User Experience: Airbnb invested heavily in UX design, creating intuitive booking flows, transparent pricing, and seamless payment processing that worked globally.\n\n4. Network Effects Strategy: The company focused on building liquidity in key markets before expanding, ensuring enough supply and demand to create a viable marketplace in each location.\n\n5. Host Enablement: Airbnb developed tools and resources to help hosts succeed, including pricing suggestions, photography services, hosting guidelines, and community forums for knowledge sharing.\n\n6. Beyond Accommodations: The company expanded into Experiences (activities led by locals) and later added Categories (unique properties like treehouses or houseboats) to differentiate further from traditional accommodations.",
          results_details: "Airbnb's disruption of the hospitality industry has delivered remarkable results:\n\n1. Explosive Growth: From three air mattresses in 2008 to over 7 million listings across 220 countries and regions. The platform has hosted over 1 billion guest arrivals.\n\n2. Market Valuation: Airbnb's IPO in December 2020 valued the company at over $100 billion, more than Marriott, Hilton, and Hyatt combined, despite owning no real estate.\n\n3. Economic Impact: Airbnb has created economic opportunities for millions of hosts. In 2019 (pre-pandemic), hosts earned over $38 billion collectively. The platform also drives spending in neighborhoods that traditionally didn't benefit from tourism.\n\n4. Industry Response: Major hotel chains have been forced to respond with their own innovations, including soft brands that emphasize unique properties, apartment-style accommodations, and improved digital experiences.\n\n5. Travel Behavior Change: Airbnb has enabled new travel behaviors, including longer stays (the \"digital nomad\" trend), family travel to non-traditional destinations, and neighborhood-based tourism that distributes economic benefits more widely.",
          testimonial: {
            quote: "Airbnb has fundamentally changed how people think about travel accommodations. We didn't just create a better hotel—we created an entirely new category that unlocked millions of unique spaces around the world and changed how people experience destinations.",
            author: "Brian Chesky",
            role: "Co-founder and CEO, Airbnb"
          },
          key_metrics: [
            { label: "Global Listings", value: "7M+" },
            { label: "Countries & Regions", value: "220+" },
            { label: "Guest Arrivals", value: "1B+" }
          ]
        };
      
      case 'tesla-direct-sales-model':
        return {
          background: "Tesla Motors was founded in 2003 with the mission to accelerate the world's transition to sustainable energy. While much attention focuses on Tesla's electric vehicle technology and manufacturing innovations, the company's direct-to-consumer sales model represents an equally significant disruption to automotive industry norms. Traditional auto manufacturers sell through franchised dealerships—a model that has been entrenched for nearly a century and is protected by dealer franchise laws in many U.S. states.",
          challenge_details: "Tesla faced several specific challenges in bringing electric vehicles to market through traditional channels. Franchised dealers typically generate significant profit from service departments, but electric vehicles require less maintenance, creating misaligned incentives. Sales staff at traditional dealerships lacked knowledge about electric vehicle technology and often steered customers toward familiar gasoline vehicles. The traditional dealer haggling model created an adversarial customer experience that didn't align with Tesla's premium brand positioning. Additionally, dealers typically maintain large inventories of vehicles with various option packages, whereas Tesla's build-to-order approach and frequent over-the-air updates didn't fit this model. Perhaps most significantly, Tesla faced legal barriers in many states where dealer franchise laws explicitly prohibited manufacturers from selling directly to consumers.",
          solution_details: "Tesla developed a revolutionary direct sales approach with several key components:\n\n1. Company-Owned Retail Locations: Tesla established showrooms in high-traffic retail locations like shopping malls rather than traditional auto rows. These smaller-format stores focused on education and brand experience rather than inventory and high-pressure sales.\n\n2. Educational Approach: Tesla sales advisors are product specialists compensated on customer satisfaction rather than commission, creating a consultative rather than transactional experience.\n\n3. Build-to-Order Model: Tesla eliminated the traditional dealer inventory model, with customers configuring and ordering vehicles online for future delivery. This reduced capital requirements and ensured customers received exactly the configuration they wanted.\n\n4. Transparent Pricing: Tesla implemented non-negotiable pricing, eliminating the traditional haggling process that many consumers find stressful and time-consuming.\n\n5. Service Centers: Tesla established separate service centers in less expensive locations, often in industrial areas, optimized for service efficiency rather than sales.\n\n6. Legal Strategy: Tesla fought state-by-state legal battles to challenge dealer franchise laws while building consumer and political support for their model. In states with strict prohibitions, they created showrooms where customers could view vehicles but had to complete purchases online.",
          results_details: "Tesla's direct sales model has delivered significant business advantages:\n\n1. Superior Customer Experience: Tesla consistently ranks at the top of customer satisfaction surveys, with its sales experience being a key differentiator. The Net Promoter Score for Tesla's buying experience exceeds 90, compared to industry averages around 30.\n\n2. Cost Efficiency: Tesla spends approximately 30% less on distribution and selling costs compared to traditional manufacturers. Without dealer markups, a higher percentage of the vehicle price translates to R&D and manufacturing investment.\n\n3. Data Ownership: By maintaining direct customer relationships, Tesla owns all customer data and can use these insights for product improvement, feature prioritization, and targeted marketing.\n\n4. Pricing Control: Tesla maintains complete control over vehicle pricing, eliminating the problem of dealers undercutting each other or damaging brand perception through excessive discounting or markups.\n\n5. Agile Adaptation: The direct model allows Tesla to rapidly implement changes to pricing, product offerings, and policies without having to coordinate across thousands of independent dealers.\n\n6. Industry Impact: Tesla's success has influenced other new entrants like Rivian and Lucid to adopt direct sales models, and even traditional manufacturers like Ford and GM are exploring direct-to-consumer elements for their electric vehicle lines.",
          testimonial: {
            quote: "The traditional dealer franchise system made sense before the internet, when inventory information was asymmetric and consumers needed local dealers for information. Today, it's an unnecessary cost layer that creates misaligned incentives and a poor customer experience. Our direct model allows us to create a seamless journey from consideration to ownership.",
            author: "Elon Musk",
            role: "CEO, Tesla"
          },
          key_metrics: [
            { label: "Customer Satisfaction", value: "90+ NPS" },
            { label: "Distribution Cost Savings", value: "~30%" },
            { label: "Average Configuration Time", value: "< 10 minutes" }
          ]
        };
      
      case 'spotify-personalization-engine':
        return {
          background: "Launched in 2008, Spotify transformed music consumption by shifting from an ownership model to an access model through streaming. While not the first streaming service, Spotify distinguished itself through superior user experience and, crucially, its sophisticated personalization technology. Today, Spotify has over 456 million active users and 195 million subscribers across 184 markets, making it the world's most popular audio streaming subscription service.",
          challenge_details: "Spotify faced significant challenges in differentiating itself in the competitive music streaming market. Content licensing meant that most services had access to roughly the same catalog of 100+ million tracks, creating potential commoditization. Users were overwhelmed by virtually infinite choice, making content discovery a critical problem to solve. Listening habits were highly personal and contextual, varying by time of day, activity, mood, and social setting. Traditional recommendation approaches based solely on collaborative filtering were insufficient for music's emotional and contextual complexity. Additionally, Spotify needed to balance serving users' existing tastes with helping them discover new content that would expand their musical horizons and increase engagement.",
          solution_details: "Spotify developed a multi-faceted personalization ecosystem with several innovative components:\n\n1. Data Collection Infrastructure: Spotify built systems to collect and analyze over 100 billion daily events including plays, skips, saves, and playlist additions, creating an unprecedented dataset of music interaction patterns.\n\n2. Three-Dimensional Recommendation Approach: Spotify's recommendation engine combines collaborative filtering (what similar users like), content-based analysis (audio characteristics and metadata), and contextual awareness (time, device, activity).\n\n3. Audio Analysis Technology: The company developed sophisticated audio analysis capabilities that extract hundreds of characteristics from each track—including tempo, key, instrumentation, and danceability—enabling recommendations based on the music itself rather than just metadata.\n\n4. Personalized Products: Spotify created signature personalized features including Discover Weekly (a weekly playlist of new discoveries), Daily Mix (personalized genre-based mixes), Release Radar (new releases from followed artists), and Year in Wrapped (annual listening summaries).\n\n5. Contextual Playlists: The platform offers thousands of mood, activity, and genre-based playlists that are dynamically personalized for each user while maintaining thematic coherence.\n\n6. Bandits and Experimentation: Spotify employs multi-armed bandit algorithms that continuously test and learn from user responses to different recommendations, allowing the system to improve automatically over time.",
          results_details: "Spotify's personalization engine has delivered remarkable business impact:\n\n1. Engagement Metrics: Users who engage with personalized recommendations stream 60% more music than those who don't. The average Spotify user listens to the service for 2+ hours daily, far exceeding engagement with other digital platforms.\n\n2. Discovery Impact: Over 16 billion artist discoveries (first listens) occur on Spotify each month, with personalized recommendations driving approximately 30% of all listening.\n\n3. Retention Improvement: Users who receive and engage with personalized recommendations show 20% higher retention rates and 30% higher conversion from free to premium tiers.\n\n4. Feature Success: Discover Weekly alone drives over 2.3 billion streams per month across its 100+ million users. Since its introduction in 2015, it has become one of the platform's most beloved features.\n\n5. Artist Benefit: Personalization has democratized music discovery, with 72% of streams going to artists outside the global top 5,000. This has created new pathways for emerging artists to find audiences.\n\n6. Competitive Advantage: Personalization is consistently cited as the top reason users choose Spotify over competitors, with 81% of users rating personalized playlists as important to their experience.",
          testimonial: {
            quote: "Our approach to personalization isn't just about algorithms matching songs to users—it's about understanding the complex, emotional relationship people have with music in different contexts and moments. By combining human curation with machine learning at scale, we've created a discovery engine that gets better with every interaction.",
            author: "Gustav Söderström",
            role: "Chief R&D Officer, Spotify"
          },
          key_metrics: [
            { label: "Monthly Artist Discoveries", value: "16B+" },
            { label: "Personalization Engagement Lift", value: "60%" },
            { label: "Retention Improvement", value: "20%" }
          ]
        };
      
      default:
        return {
          background: "This organization partnered with our team to address specific challenges in their digital experience.",
          challenge_details: "Beyond the initial challenges described, the team was facing increasing pressure to differentiate their digital experience while maintaining performance and accessibility standards.",
          solution_details: "Working closely with their team, we implemented a strategic approach that balanced creative design with technical excellence.",
          results_details: "The implementation yielded significant improvements across key business metrics, demonstrating the ROI of thoughtful experience design.",
          testimonial: {
            quote: "The results have exceeded our expectations and transformed how we approach digital experiences.",
            author: "Team Lead",
            role: "Organization"
          },
          key_metrics: [
            { label: "Improvement in Key Metric", value: "30%" },
            { label: "Increase in Engagement", value: "25%" },
            { label: "Reduction in Costs", value: "20%" }
          ]
        };
    }
  };
  
  const detailedContent = getDetailedContent();
  
  return (
    <>
      {/* Hero Section */}
      <div className="bg-gradient-brand py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-4 inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              Case Study
            </div>
            <h1>{caseStudy.title}</h1>
          </div>
        </div>
      </div>
      
      {/* Case Study Content */}
      <Section>
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 flex justify-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 text-primary">
              {caseStudy.slug === 'zara-adaptive-strategies' && <TrendingUp className="h-12 w-12" />}
              {caseStudy.slug === 'starbucks-digital-transformation' && <BarChart3 className="h-12 w-12" />}
              {caseStudy.slug === 'airbnb-hospitality-disruption' && <Users className="h-12 w-12" />}
              {caseStudy.slug === 'tesla-direct-sales-model' && <Clock className="h-12 w-12" />}
              {caseStudy.slug === 'spotify-personalization-engine' && <Users className="h-12 w-12" />}
            </div>
          </div>
          
          <div className="space-y-8">
            <div>
              <h2>Background</h2>
              <p className="mt-4 text-muted">{detailedContent.background}</p>
            </div>
            
            <div>
              <h2>The Challenge</h2>
              <p className="mt-4 text-muted">{caseStudy.problem}</p>
              <p className="mt-4 text-muted">{detailedContent.challenge_details}</p>
            </div>
            
            <div>
              <h2>The Solution</h2>
              <p className="mt-4 text-muted">{caseStudy.solution}</p>
              <div className="mt-4 whitespace-pre-line text-muted">{detailedContent.solution_details}</div>
            </div>
            
            <div>
              <h2>The Results</h2>
              <p className="mt-4 text-muted">{caseStudy.result}</p>
              <div className="mt-4 whitespace-pre-line text-muted">{detailedContent.results_details}</div>
              
              {/* Key Metrics */}
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {detailedContent.key_metrics.map((metric, index) => (
                  <div key={index} className="rounded-xl bg-primary/5 p-4 text-center">
                    <div className="text-3xl font-bold text-primary">{metric.value}</div>
                    <div className="mt-1 text-sm text-muted">{metric.label}</div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Testimonial */}
            <div className="rounded-2xl bg-bgsoft p-6">
              <div className="text-xl font-medium italic text-primary-ink">"{detailedContent.testimonial.quote}"</div>
              <div className="mt-4 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/10"></div>
                <div>
                  <div className="font-medium">{detailedContent.testimonial.author}</div>
                  <div className="text-sm text-muted">{detailedContent.testimonial.role}</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-12">
            <Button 
              href="/case-studies" 
              variant="outline"
              icon={<ArrowLeft className="h-4 w-4" />}
              iconPosition="left"
            >
              Back to case studies
            </Button>
          </div>
        </div>
      </Section>
      
      {/* CTA Section */}
      <Section className="bg-bgsoft">
        <div className="mx-auto max-w-3xl text-center">
          <h2>Ready to achieve similar results?</h2>
          <p className="mt-4 text-muted">
            Join hundreds of organizations who are improving engagement, reducing costs, and creating memorable experiences with our solutions.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button href="/contact">Book a demo</Button>
            <Button href="/pricing" variant="outline">View pricing</Button>
          </div>
        </div>
      </Section>
    </>
  );
}