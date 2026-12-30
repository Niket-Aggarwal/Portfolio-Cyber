import { useState } from "react";
import { sendContactForm } from "../../utility/Work";

const SOCIALS = [
  { label: "Email", value: "niketaggarwal2208@gmail.com", href: "mailto:niketaggarwal2208@gmail.com" },
  { label: "GitHub", value: "github.com/Niket-Aggarwal", href: "https://github.com/Niket-Aggarwals" },
  { label: "LinkedIn", value: "linkedin.com/in/niket-aggarwal", href: "https://www.linkedin.com/in/niket-aggarwal/" },
  { label: "Medium", value: "medium.com/@21.xiia.niketaggarwal", href: "https://medium.com/@21.xiia.niketaggarwal" },
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateForm(data) {
  const errors = {};
  const name = data.name.trim();
  const email = data.email.trim();
  const title = data.title.trim();
  const description = data.description.trim();

  if (!name) {
    errors.name = "! Name is required.";
  } else if (name.length < 2) {
    errors.name = "! Name must be at least 2 characters.";
  }

  if (!email) {
    errors.email = "! Email is required.";
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = "! Enter a valid email address.";
  }

  if (!title) {
    errors.title = "! Title is required.";
  } else if (title.length < 3) {
    errors.title = "! Title must be at least 3 characters.";
  }

  if (!description) {
    errors.description = "! Description is required.";
  } else if (description.length < 10) {
    errors.description = "! Description must be at least 10 characters.";
  }

  return errors;
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    title: "",
    description: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: "idle", message: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({ state: "error", message: "! Fix the highlighted fields above." });
      return;
    }

    setErrors({});
    setStatus({ state: "sending", message: "Transmitting encrypted payload..." });

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      title: formData.title.trim(),
      description: formData.description.trim(),
    };

    const res = await sendContactForm(payload);
    if (res.success) {
      setStatus({
        state: "success",
        message: res.message || "Transmission complete. Message received.",
      });
      setFormData({ name: "", email: "", title: "", description: "" });
    } else {
      setStatus({
        state: "error",
        message: res.message || "Transmission failed. Please try again.",
      });
    }
  };

  const inputClass = (field) =>
    `rounded border bg-black/50 px-3 py-2 text-white placeholder-gray-600 focus:outline-none ${errors[field]
      ? "border-red-500/70 focus:border-red-400"
      : "border-white/15 focus:border-emerald-500/60"
    }`;

  return (
    <section id="contact" className="scroll-mt-20 py-10 pb-16 sm:py-11 sm:pb-20">
      <div className="mb-5 border-b border-white/10 pb-3 sm:mb-6">
        <p className="font-mono text-xs text-emerald-400">
          root@niket:~$ <span className="text-white">./send.sh</span>
        </p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Contact
        </h2>
      </div>

      <div className="grid gap-8 lg:grid-cols-5 lg:gap-6">
        <div className="order-2 space-y-4 font-mono sm:rounded sm:border sm:border-white/10 sm:bg-[#090b0f]/90 sm:p-5 lg:order-1 lg:col-span-2">
          <p className="text-xs tracking-widest text-emerald-400">
            :: DIRECT_CHANNELS
          </p>
          <p className="text-xs leading-relaxed text-gray-400">
            Reach out for security collaborations, internships or project inquiries
          </p>
          <div className="space-y-3 pt-2 text-xs">
            {SOCIALS.map((item) => (
              <div key={item.label} className="flex flex-col gap-0.5">
                <span className="text-[10px] tracking-widest text-gray-500">
                  {item.label}
                </span>
                <a href={item.href} target={item.label === "Email" ? undefined : "_blank"} rel={item.label === "Email" ? undefined : "noreferrer"}
                  className="text-gray-200 transition hover:text-emerald-400"
                >
                  {item.value}
                </a>
              </div>
            ))}
          </div>
        </div>
        <form noValidate onSubmit={handleSubmit}
          className="order-1 space-y-4 font-mono text-xs sm:rounded sm:border sm:border-emerald-500/30 sm:bg-[#090b0f]/95 sm:p-5 lg:order-2 lg:col-span-3"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5">
              <span className="text-emerald-400">name:</span>
              <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Your name"
                className={inputClass("name")}
              />
              {errors.name && (
                <span className="text-[11px] text-red-400">{errors.name}</span>
              )}
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-emerald-400">email:</span>
              <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="you@domain.com" className={inputClass("email")}
              />
              {errors.email && (
                <span className="text-[11px] text-red-400">{errors.email}</span>
              )}
            </label>
          </div>
          <label className="flex flex-col gap-1.5">
            <span className="text-emerald-400">title:</span>
            <input type="text" name="title" value={formData.title} onChange={handleChange}
              placeholder="Subject / Inquiry" className={inputClass("title")}
            />
            {errors.title && (
              <span className="text-[11px] text-red-400">{errors.title}</span>
            )}
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-emerald-400">description:</span>
            <textarea name="description" rows={4} value={formData.description} onChange={handleChange}
              placeholder="Write your message..." className={inputClass("description")}
            />
            {errors.description && (
              <span className="text-[11px] text-red-400">{errors.description}</span>
            )}
          </label>
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button type="submit" disabled={status.state === "sending"}
              className="cursor-pointer rounded border border-emerald-500/60 bg-emerald-500/15 px-5 py-2.5 uppercase tracking-wider text-emerald-300 transition hover:bg-emerald-500/25 disabled:opacity-50"
            >
              {status.state === "sending" ? "Sending..." : "> Transmit"}
            </button>
            {status.message && (
              <span
                className={status.state === "error" ? "text-red-400" : status.state === "success" ? "text-emerald-400" : "text-gray-400"}
              >
                {status.message}
              </span>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}