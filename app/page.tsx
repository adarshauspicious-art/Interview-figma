"use client";
import Image from "next/image";

export default function Home() {
  return (
    <main>
      {/*Mission Section*/}
      <section className="bg-black text-white py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            {/* Left Side */}
            <div>
              {/* adding stars */}   
              <span className="inline-flex items-center gap-6 rounded-full bg-zinc-900 px-6 py-2 text-sm text-white">
                <Image
                  src="/icons/star.svg"
                  alt="Star"
                  width={14}
                  height={14}
                />
                OUR MISSION
                <Image
                  src="/icons/star.svg"
                  alt="Star"
                  width={14}
                  height={14}
                />
              </span>

              {/* Heading */}
              <h1 className="mt-8 text-4xl md:text-5xl  leading-tight">
                Elite Engineering for
                <br />
                the AI Era
              </h1>

              {/* Paragraph */}
              <p className="mt-6 text-gray-400 leading-8 text-sm md:text-base">
                We transform enterprise operations with scalable, AI-driven
                cloud infrastructure designed to grow with your business. By
                integrating multi-step reasoning agents with serverless
                backends, we build digital infrastructure that learns and adapts
                in real time.
              </p>
            </div>

            {/* Right Side */}
            <div className="space-y-3 self-end">
              <div className="rounded-xl bg-zinc-900 p-5">
                <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                  <span className="text-cyan-400 font-bold mr-1.5">10x</span>
                  Faster deployment with Serverless Architecture.
                </p>
              </div>

              <div className="rounded-xl bg-zinc-900 p-5">
                <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                  <span className="text-orange-500 font-bold mr-1.5">100%</span>
                  Cloud-Native Focus across AWS, Azure, and GCP.
                </p>
              </div>

              <div className="rounded-xl bg-zinc-900 p-5">
                <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                  <span className="text-purple-500 font-bold mr-1.5">
                    Multi-Modal
                  </span>
                  AI integrations from chatbots to autonomous task agents.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          {/* Badge */}
          <span className="inline-flex justify-center gap-5 rounded-full text-black px-6 py-2 text-sm border border-gray-200">
            <Image src="/icons/star.svg" alt="Star" width={14} height={14} />
            TECHNOLOGY DOMAINS
            <Image src="/icons/star.svg" alt="Star" width={14} height={14} />
          </span>

          {/* Heading */}
          <h2 className="mt-6 text-5xl ">Our four core engineering pillars</h2>

          <p className="mt-4 max-w-3xl text-xl text-gray-500">
            We transform slow manual processes into high-performance <br />{" "}
            digital systems engineered to scale securely.
          </p>

          {/* Cards */}
          <div className="mt-16 grid md:grid-cols-3 gap-5">
            {/* Left Cards */}
            <div className="space-y-8">
              <div className="rounded-2xl border border-gray-200 p-6">
                <h3 className="text-xl font-semibold flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-[#35AEA4] flex items-center justify-center">
                    <Image
                      src="/icons/aiLogo.svg"
                      alt="icon"
                      width={23}
                      height={23}
                    />
                  </span>
                  Agentic AI & Automation
                </h3>

                <p className="mt-4 text-gray-500">
                  Deploy autonomous AI agents to execute complex business
                  workflows. Eliminate manual errors and streamline repetitive
                  background tasks at an enterprise scale.
                </p>
              </div>

              <div className="rounded-2xl border border-gray-200 p-6">
                <h3 className="text-xl font-semibold flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-[#35AEA4] flex items-center justify-center flex-shrink-0">
                    <Image
                      src="/icons/aiLogo.svg"
                      alt="icon"
                      width={23}
                      height={23}
                    />
                  </span>
                  AWS Serverless Cloud
                </h3>

                <p className="mt-4 text-gray-500">
                  Build applications on serverless AWS architecture that scales
                  instantly during traffic spikes. Maximize system speed while
                  slashing unnecessary cloud hosting bills.
                </p>
              </div>
            </div>

            {/* Center Image */}
            <div>
              <img
                src="/icons/robo.svg"
                alt="Robot"
                className="rounded-3xl w-full h-full object-cover"
              />
            </div>

            {/* Right Cards */}
            <div className="space-y-8">
              {/* Card 1 */}
              <div className="rounded-2xl border border-[#35AEA4] p-6">
                <h3 className="text-xl font-semibold flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-[#35AEA4] flex items-center justify-center flex-shrink-0">
                    <Image
                      src="/icons/aiLogo.svg"
                      alt="icon"
                      width={23}
                      height={23}
                    />
                  </span>
                  Custom Apps & Data Platforms
                </h3>

                <p className="mt-4 text-gray-500">
                  Turn scattered operations into high-performance web platforms.
                  We build centralized dashboards that make tracking your
                  business data fast and completely paperless.
                </p>
              </div>

              {/* Card 2 */}
              <div className="rounded-2xl border border-gray-200 p-6">
                <h3 className="text-xl font-semibold flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-[#35AEA4] flex items-center justify-center flex-shrink-0">
                    <Image
                      src="/icons/aiLogo.svg"
                      alt="icon"
                      width={23}
                      height={23}
                    />
                  </span>
                  UI/UX & Secure Engineering
                </h3>

                <p className="mt-4 text-gray-500">
                  Transform heavy business logic into fast, minimalist user
                  interfaces. Every system is engineered with ironclad security
                  and continuous threat monitoring.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
