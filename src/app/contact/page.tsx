"use client";
import { useState } from "react";
import { toast } from "sonner";
interface ContactFormData {
  firstName: string;
  lastName: string;
  workEmail: string;
  phoneNumber: string;
  companyName: string;
  additionalInfo: string;
}

const ContactForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<ContactFormData>({
    firstName: "",
    lastName: "",
    workEmail: "",
    phoneNumber: "",
    companyName: "",
    additionalInfo: "",
  });

  const handleInputChange = (field: keyof ContactFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate required fields
    const requiredFields = [
      "firstName",
      "lastName",
      "workEmail",
      "companyName",
      "additionalInfo",
    ];
    const missingFields = requiredFields.filter(
      (field) => !formData[field as keyof ContactFormData],
    );

    if (missingFields.length > 0) {
      toast.error("Missing Information", {
        description: "Please fill in all required fields.",
      });
      return;
    }

    setIsLoading(true);

    try {
      // Simulate form submission
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      toast("Success!", {
        description:
          "Thank you for your interest. Our team will contact you soon.",
      });

      // Reset form
      setFormData({
        firstName: "",
        lastName: "",
        workEmail: "",
        phoneNumber: "",
        companyName: "",
        additionalInfo: "",
      });
    } catch (error) {
      toast.error("Error", {
        description: "Something went wrong. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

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

          {/* Right Column - Form */}
          <div className="bg-zapier-offwhite rounded-lg  p-8 shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Fields */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="firstName" className="text-sm font-medium ">
                    First name <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="firstName"
                    type="text"
                    value={formData.firstName}
                    onChange={(e) =>
                      handleInputChange("firstName", e.target.value)
                    }
                    className=" h-10 w-full rounded text-black focus:outline-zapier-blue p-4 border outline-none  bg-white"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="lastName" className="text-sm font-medium">
                    Last name <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="lastName"
                    type="text"
                    value={formData.lastName}
                    onChange={(e) =>
                      handleInputChange("lastName", e.target.value)
                    }
                    className=" h-10 w-full rounded text-black focus:outline-zapier-blue p-4 border outline-none  bg-white"
                    required
                  />
                </div>
              </div>

              {/* Email and Phone */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="workEmail" className="text-sm font-medium ">
                    Work email <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="workEmail"
                    type="email"
                    value={formData.workEmail}
                    onChange={(e) =>
                      handleInputChange("workEmail", e.target.value)
                    }
                    className=" h-10 w-full rounded text-black focus:outline-zapier-blue p-4 border outline-none  bg-white"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phoneNumber" className="text-sm font-medium ">
                    Phone number
                  </label>
                  <input
                    id="phoneNumber"
                    type="tel"
                    value={formData.phoneNumber}
                    onChange={(e) =>
                      handleInputChange("phoneNumber", e.target.value)
                    }
                    className=" h-10 w-full rounded text-black focus:outline-zapier-blue p-4 border outline-none  bg-white"
                  />
                </div>
              </div>

              {/* Company */}
              <div className="space-y-2">
                <label htmlFor="companyName" className="text-sm font-medium ">
                  Company name <span className="text-destructive">*</span>
                </label>
                <input
                  id="companyName"
                  type="text"
                  value={formData.companyName}
                  onChange={(e) =>
                    handleInputChange("companyName", e.target.value)
                  }
                  className=" h-10 w-full rounded text-black focus:outline-zapier-blue p-4 border outline-none  bg-white"
                  required
                />
              </div>
              {/* Additional Info */}
              <div className="space-y-2">
                <label
                  htmlFor="additionalInfo"
                  className="text-sm font-medium text-form-label"
                >
                  What else would you like to discuss?{" "}
                  <span className="text-destructive">*</span>
                </label>
                <textarea
                  id="additionalInfo"
                  value={formData.additionalInfo}
                  onChange={(e) =>
                    handleInputChange("additionalInfo", e.target.value)
                  }
                  className="min-h-10 w-full rounded text-black focus:outline-zapier-blue p-4 border outline-none  bg-white"
                  placeholder="Please provide any other details here."
                  required
                />
              </div>

              {/* Privacy Policy */}
              <div className="text-sm text-form-label">
                By clicking submit below, you agree to BakingAI's{" "}
                <a
                  href="/privacy-policy"
                  className="text-zapier-blue hover:underline"
                >
                  Privacy Policy
                </a>{" "}
                and to receive marketing emails and phone calls (if a phone
                number was provided) from BakingAI. You may unsubscribe at any
                time.
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-zapier-blue hover:bg-zapier-blue/90 text-primary-foreground py-3 font-medium"
                disabled={isLoading}
              >
                {isLoading ? "Submitting..." : "Submit"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
