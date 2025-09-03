"use client";

import { useEffect } from "react";

const ContactForm = () => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <div className="min-h-screen py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Column - Content */}
          <div className="space-y-8">
            <div>
              <p className="text-sm font-medium text-form-label uppercase tracking-wider mb-4">
                CONTACT OUR TEAM
              </p>
              <h1 className="text-5xl font-bold text-foreground leading-tight mb-6">
                Unlock growth with AI automation
              </h1>
              <p className="text-lg text-form-label leading-relaxed mb-12">
                Talk to one of our experts to plan your AI strategy, explore use
                cases, or get a personalized demo. We're here to help.
              </p>
            </div>

            <div className="space-y-8">
              <h3 className="text-xl font-semibold text-foreground">
                On your first 30 minute call, you'll learn how to:
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-4 flex-shrink-0"></div>
                  <span className="text-form-label">
                    Turn AI initiatives into impactful use cases
                  </span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-4 flex-shrink-0"></div>
                  <span className="text-form-label">
                    Learn how similar companies innovate with AI
                  </span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-4 flex-shrink-0"></div>
                  <span className="text-form-label">
                    Start your roadmap to AI transformation
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <div
            className="h-[700px] w-full"
            dangerouslySetInnerHTML={{
              __html: `<div
          class="calendly-inline-widget"
          data-url="https://calendly.com/bakingai-agency/30min"
          style="min-width:320px;height:100%;"
        ></div>`,
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
