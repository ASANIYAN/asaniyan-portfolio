import { Form } from "@/components/ui/form";
import { useContactForm } from "./hooks/useContactForm";
import type { ContactFormType } from "./schema/contactSchema";
import CustomFormInput from "@/components/CustomFormInput";
import CustomFormTextArea from "@/components/CustomFormTextArea";
import MonoButton from "@/components/MonoButton";
import { ArrowUpRight } from "lucide-react";

const Talk = () => {
  const { form, mutation } = useContactForm();

  const onSubmit = (data: ContactFormType) => {
    mutation.mutate(data);
  };

  return (
    <section
      id="contact"
      className="relative z-10 w-full bg-black text-white pt-24 md:pt-[150px] pb-20 md:pb-[120px] px-4 md:px-[30px] overflow-hidden"
    >
      {/* Mōno™ Atmospheric Background Image (.framer-h3n6mn: opacity 0.42, scale 1.15) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src="/images/editorial/abstract-dark-fluid.jpg"
          alt=""
          aria-hidden="true"
          width={1400}
          height={1050}
          loading="lazy"
          className="h-full w-full object-cover opacity-35 scale-110 blur-[2px]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/75 to-black" />
      </div>

      {/* Subtle Ambient Noise */}
      <div className="mono-noise absolute inset-0 opacity-25 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-[1400px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
        {/* Left Column: Editorial Prompt & Direct Contact Info */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-10">
          <div className="space-y-5">
            <span className="mono-meta text-white/60">(Contact)</span>
            <h2 className="mono-section-xl text-[48px] sm:text-[64px] md:text-[76px] text-white">
              Let's talk!
            </h2>
            <p className="text-[16px] md:text-[18px] font-medium tracking-[-0.4px] leading-[1.45] text-white/65 max-w-[420px]">
              Have a product, engineering role, or architectural problem in
              mind? Reach out directly or send a message through the form.
            </p>
          </div>

          <div className="space-y-6 pt-4 border-t border-white/15">
            <div>
              <p className="mono-meta text-white/45 mb-2">(Direct Email)</p>
              <a
                href="mailto:ayomidepaulasaniyan@gmail.com"
                className="group inline-flex items-center gap-2 text-[17px] md:text-[19px] font-semibold tracking-[-0.5px] text-white hover:text-white/80 transition-colors break-all"
              >
                <span>ayomidepaulasaniyan@gmail.com</span>
                <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="https://www.linkedin.com/in/ayomide-asaniyan/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#222222] hover:bg-[#333333] px-4 py-2 text-xs font-semibold text-white transition-colors"
              >
                (LinkedIn)
              </a>
              <a
                href="https://github.com/ASANIYAN"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#222222] hover:bg-[#333333] px-4 py-2 text-xs font-semibold text-white transition-colors"
              >
                (GitHub)
              </a>
              <a
                href="/Asaniyan_Ayomide_Paul_CV.pdf"
                download="Asaniyan_Ayomide_Paul_CV.pdf"
                className="rounded-full bg-[#222222] hover:bg-[#333333] px-4 py-2 text-xs font-semibold text-white transition-colors"
              >
                (Resume PDF)
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Mōno™ Frosted Glass Form Card (.framer-14efz1m: rgba(255,255,255,0.14), blur(15px)) */}
        <div className="lg:col-span-7">
          <div className="rounded-[16px] bg-white/[0.12] border border-white/20 backdrop-blur-[15px] p-6 sm:p-9 md:p-11 shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <p className="mono-meta text-white/60">(Send a message)</p>
                <h3 className="mt-1 text-[28px] sm:text-[34px] font-medium tracking-[-1.2px] text-white">
                  Start a conversation.
                </h3>
              </div>
              <div className="hidden sm:flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-white" />
                <span className="h-2 w-2 rounded-full bg-white/30" />
                <span className="h-2 w-2 rounded-full bg-white/30" />
              </div>
            </div>

            <Form {...form}>
              <form
                className="w-full space-y-5"
                onSubmit={form.handleSubmit(onSubmit)}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <CustomFormInput
                    name="name"
                    label="Your Name"
                    control={form.control}
                    placeholder="Jane Doe"
                    formLabelClassName="text-white/75 text-xs font-semibold tracking-[-0.3px]"
                    inputClassName="rounded-[10px] border-white/15 bg-black/40 h-[52px] text-white placeholder:text-white/40 focus-visible:border-white/60"
                  />

                  <CustomFormInput
                    name="email"
                    label="Email Address"
                    control={form.control}
                    placeholder="jane@company.com"
                    formLabelClassName="text-white/75 text-xs font-semibold tracking-[-0.3px]"
                    inputClassName="rounded-[10px] border-white/15 bg-black/40 h-[52px] text-white placeholder:text-white/40 focus-visible:border-white/60"
                  />
                </div>

                <CustomFormTextArea
                  name="message"
                  label="Message"
                  control={form.control}
                  teaxtareaClassName="min-h-[180px] resize-none rounded-[10px] border-white/15 bg-black/40 text-white placeholder:text-white/40 focus-visible:border-white/60"
                  formLabelClassName="text-white/75 text-xs font-semibold tracking-[-0.3px]"
                  placeholder="Tell me about what you're building..."
                />

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-white/55">
                    Typically responds within 24 hours.
                  </p>

                  <MonoButton
                    type="submit"
                    variant="light"
                    disabled={mutation.isPending}
                    className="w-full sm:w-auto min-w-[160px]"
                  >
                    {mutation.isPending ? "Sending..." : "Send Message"}
                  </MonoButton>
                </div>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Talk;
