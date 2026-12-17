import { JSX, useEffect, useRef, useState } from "react";
import { sendContactEmail } from "../hooks/sendContactEmail";
import { SendIcon } from "./Icons";

export interface IContactMeProps {
    show: boolean;
    setShow(val: boolean): void;
}

export interface ContactMeForm {
    name: string;
    company: string;
    email: string;
    message: string;
}

export function ContactMe(props: IContactMeProps): JSX.Element {
    const { show, setShow } = props;
    const defaultForm: ContactMeForm = {
        name: "",
        company: "",
        email: "",
        message: "",
    };
    const defaultFormValidation = {
        name: false,
        company: true,
        email: false,
        message: false,
    };
    const [form, setForm] = useState(defaultForm)
    const [formValidation, setFormValidation] = useState(defaultFormValidation);
    const [showValidation, setShowValidation] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [formSubmitting, setFormSubmitting] = useState(false);
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (show && !dialog.open) dialog.showModal();
        if (!show && dialog.open) dialog.close();
    }, [show]);

    const validateAndSend = () => {
        const newFormValidation = {
            name: !!form.name,
            company: true,
            email: !!form.email && (/^[a-z0-9_.±]+@[a-z0-9.-]+(\.[a-z]{2,})+$/gi).test(form.email),
            message: !!form.message,
        }
        if (Object.values(newFormValidation).every(i => i)) {
            setFormSubmitting(true);
            sendContactEmail(form).then((value) => {
                if (value) {
                    setShow(false);
                    setForm(defaultForm);
                    setFormValidation(defaultFormValidation);
                    setErrorMessage("");
                    setShowValidation(false);
                } else {
                    setErrorMessage("There was a problem submitting your request.");
                }
                setFormSubmitting(false);
            });
        } else {
            setFormValidation(newFormValidation);
            setShowValidation(true);
            const firstInvalid = (["name", "email", "message"] as const).find(key => !newFormValidation[key]);
            if (firstInvalid) document.getElementById(`contact-${firstInvalid}`)?.focus();
        }
    }

    const updateField = (name: string, value: string) => {
        setForm({ ...form, [name]: value })
    }

    const invalid = (key: keyof typeof formValidation) => showValidation && !formValidation[key];

    return (
        <dialog
            ref={dialogRef}
            className="dialog"
            aria-labelledby="contact-title"
            onClose={() => setShow(false)}
        >
            <form
                className="dialog__body"
                noValidate
                onSubmit={e => { e.preventDefault(); validateAndSend(); }}
            >
                <h2 id="contact-title">Contact Matt</h2>
                <div className="field">
                    <label htmlFor="contact-name">Name <span className="req">(required)</span></label>
                    <input id="contact-name" name="name" type="text" autoComplete="name" value={form.name} aria-invalid={invalid("name")} aria-describedby="contact-name-help" onChange={e => { updateField("name", e.target.value) }} disabled={formSubmitting} />
                    <p className="field__help" id="contact-name-help">{invalid("name") ? "Add your name." : ""}</p>
                </div>
                <div className="field">
                    <label htmlFor="contact-company">Company</label>
                    <input id="contact-company" name="company" type="text" autoComplete="organization" value={form.company} onChange={e => { updateField("company", e.target.value) }} disabled={formSubmitting} />
                </div>
                <div className="field">
                    <label htmlFor="contact-email">Email <span className="req">(required)</span></label>
                    <input id="contact-email" name="email" type="email" inputMode="email" autoComplete="email" value={form.email} aria-invalid={invalid("email")} aria-describedby="contact-email-help" onChange={e => { updateField("email", e.target.value) }} disabled={formSubmitting} />
                    <p className="field__help" id="contact-email-help">{invalid("email") ? "Write it as name@example.com." : ""}</p>
                </div>
                <div className="field">
                    <label htmlFor="contact-message">Message <span className="req">(required)</span></label>
                    <textarea id="contact-message" name="message" value={form.message} aria-invalid={invalid("message")} aria-describedby="contact-message-help" onChange={e => { updateField("message", e.target.value) }} disabled={formSubmitting} />
                    <p className="field__help" id="contact-message-help">{invalid("message") ? "Add a message." : ""}</p>
                </div>
                <p className="form-error" role="alert">{errorMessage}</p>
                <div className="dialog__actions">
                    <button type="button" className="btn btn--primary" onClick={() => { validateAndSend() }} disabled={formSubmitting} aria-busy={formSubmitting}>
                        Send
                        {formSubmitting ?
                            <span className="spinner keep-motion" aria-hidden="true" />
                            :
                            <SendIcon />
                        }
                    </button>
                    <button type="button" className="btn" disabled={formSubmitting} onClick={() => setShow(false)}>Cancel</button>
                </div>
            </form>
        </dialog>
    )
}
