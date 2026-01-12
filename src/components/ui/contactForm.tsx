"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { sendContactForm } from "@/app/lib/api";

interface FormValues {
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
}

const initValues: FormValues = {
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
};

interface State {
    isLoading: boolean;
    error: string;
    values: FormValues;
}

const initState: State = {
    isLoading: false,
    error: "",
    values: initValues,
};

export default function ContactForm() {
    const [state, setState] = useState<State>(initState);
    const [touched, setTouched] = useState<FormValues>({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
    });

    const { values, isLoading, error } = state;

    const onBlur = ({
        target,
    }: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        setTouched((prev) => ({ ...prev, [target.name]: true }));

    const handleChange = ({
        target,
    }: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        setState((prev) => ({
            ...prev,
            values: {
                ...prev.values,
                [target.name]: target.value,
            },
        }));

    const onSubmit = async (e?: React.MouseEvent<HTMLButtonElement>) => {
        // Prevent default form submission
        if (e) {
            e.preventDefault();
            e.stopPropagation();
        }

        // Validate required fields
        if (!values.name || !values.email || !values.phone || !values.subject || !values.message) {
            toast.error("Please fill in all required fields");
            return;
        }

        setState((prev) => ({
            ...prev,
            isLoading: true,
            error: "", 
        }));

        try {
            console.log("📤 Submitting contact form...", values);
            const result = await sendContactForm(values);
            console.log("✅ Contact form submitted successfully:", result);
            
            // Show success message
            toast.success(result.message || "Message sent successfully!");
        
            // Reset form
            setTouched({
                name: "",
                email: "",
                phone: "",
                subject: "",
                message: "",
            });
            setState(initState);
        } catch (error: any) {
            console.error("❌ Contact form error:", error);
            const errorMessage = error.message || "Failed to send message. Please try again.";
            setState((prev) => ({
                ...prev,
                isLoading: false,
                error: errorMessage,
            }));
            toast.error(errorMessage);
        }
    };

    return (
        <div className="max-w-450px p-6 rounded-xl bg-white">
            {error && <p className="text-red-500 mb-4">{error}</p>}
           
            <div className="mb-5">
                <label htmlFor="name" className="block mb-2 text-customYellow">
                    Name
                </label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    className={`border ${touched.name && !values.name
                        ? "border-red-300"
                        : "border-customYellow"
                        } px-4 py-2 rounded w-full transition duration-300`}
                    value={values.name}
                    onChange={handleChange}
                    onBlur={onBlur}
                />
                {touched.name && !values.name && (
                    <p className="text-red-500 mt-1">Required</p>
                )}
            </div>

          
            <div className="mb-5">
                <label htmlFor="email" className="block mb-2 text-customYellow">
                    Email
                </label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    className={`border ${touched.email && !values.email
                        ? "border-red-300"
                        : "border-customYellow"
                        } px-4 py-2 rounded w-full transition duration-300`}
                    value={values.email}
                    onChange={handleChange}
                    onBlur={onBlur}
                />
                {touched.email && !values.email && (
                    <p className="text-red-500 mt-1">Required</p>
                )}
            </div>

            <div className="mb-5">
                <label htmlFor="phone" className="block mb-2 text-customYellow">
                    Phone Number
                </label>
                <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className={`border ${touched.phone && !values.phone
                        ? "border-red-300"
                        : "border-customYellow"
                        } px-4 py-2 rounded w-full transition duration-300`}
                    value={values.phone}
                    onChange={handleChange}
                    onBlur={onBlur}
                    placeholder="+00 0000000000"
                />
                {touched.phone && !values.phone && (
                    <p className="text-red-500 mt-1">Required</p>
                )}
            </div>

            <div className="mb-5">
                <label htmlFor="subject" className="block mb-2 text-customYellow">
                    Subject
                </label>
                <input
                    type="text"
                    id="subject"
                    name="subject"
                    className={`border ${touched.subject && !values.subject
                        ? "border-red-300"
                        : "border-customYellow"
                        } px-4 py-2 rounded w-full transition duration-300`}
                    value={values.subject}
                    onChange={handleChange}
                    onBlur={onBlur}
                />
                {touched.subject && !values.subject && (
                    <p className="text-red-500 mt-1">Required</p>
                )}
            </div>

            <div className="mb-5">
                <p className="block mb-2 text-customYellow">
                    Message
                </p>
                <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className={`border ${touched.message && !values.message
                        ? "border-red-300"
                        : "border-customYellow"
                        } px-4 py-2 rounded w-full transition duration-300`}
                    value={values.message}
                    onChange={handleChange}
                    onBlur={onBlur}
                />
                {touched.message && !values.message && (
                    <p className="text-red-500 mt-1">Required</p>
                )}
            </div>

            <button
                type="button"
                disabled={
                    isLoading ||
                    !values.name ||
                    !values.email ||
                    !values.phone ||
                    !values.subject ||
                    !values.message
                }
                onClick={onSubmit}
                className={`w-full border ${isLoading
                    ? "bg-blue-600 text-white cursor-wait opacity-50"
                    : "bg-customYellow hover:bg-blue-500 text-white cursor-pointer"
                    } px-4 py-2 rounded transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed`}
            >
                {isLoading ? "Sending..." : "Submit"}
            </button>
        </div>
    );
}
