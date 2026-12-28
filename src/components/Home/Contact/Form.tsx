import { useRef, useState } from "react";
import Input from "./Input";
import Modal from "@app/components/UI/Modal";
import CheckIcon from "@app/assets/check.svg?react";
import ErrorIcon from "@app/assets/error.svg?react";
import FormActions from "./FormActions";
import { emailRegex } from "@app/constants";
import { STATUS, type Status } from "@app/types/status";

export default function Form() {
  const [sentStatus, setSentStatus] = useState<Status | null>(null);
  const [isClicked, setIsClicked] = useState(false);
  const [isInvalidMessage, setIsInvalidMessage] = useState(false);
  const [isInvalidEmail, setIsInvalidEmail] = useState(false);
  const form: React.RefObject<HTMLFormElement | null> =
    useRef<HTMLFormElement>(null);

  const sendEmail = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsClicked(true);
    setIsInvalidMessage(false);
    setIsInvalidEmail(false);

    if (!form.current) return;
    const formElement: HTMLFormElement = form.current;
    const formData: FormData = new FormData(formElement);
    const email = formData.get("email") as string;
    const message = formData.get("message") as string;

    if (
      !message.trim().length ||
      !email.trim().length ||
      !emailRegex.test(email)
    ) {
      if (!message.trim().length) {
        setIsInvalidMessage(true);
      }
      if (!email.trim().length || !emailRegex.test(email)) {
        setIsInvalidEmail(true);
      }
      setIsClicked(false);
      return;
    }

    const name = (formData.get("name") as string) || "";
    const title = (formData.get("title") as string) || "";
    const gmailComposeUrl =
      "https://mail.google.com/mail/?view=cm&fs=1&to=jainkushal785%40gmail.com" +
      `&su=${encodeURIComponent(title)}` +
      `&body=${encodeURIComponent(`Hi Kushal,\n\n${message}\n\nFrom: ${name}\nEmail: ${email}`)}`;

    const composeWindow = window.open(gmailComposeUrl, "_blank");
    if (composeWindow) {
      composeWindow.opener = null;
    }
    setIsClicked(false);
    setSentStatus(composeWindow ? STATUS.SUCCESS : STATUS.ERROR);
  };

  return (
    <>
      <form
        ref={form}
        onSubmit={sendEmail}
        className="relative flex w-full flex-col gap-5"
      >
        <Input type="text" placeholder="Name" name="name" />
        <Input
          type="email"
          placeholder="Email"
          name="email"
          invalid={isInvalidEmail}
        />
        <Input type="text" placeholder="Subject" name="title" />
        <textarea
          className={`border-primary-black w-full rounded border-2 px-6 py-4 text-base/[125%] tracking-tight focus:text-zinc-800 ${isInvalidMessage ? "border-red-700 text-red-700 placeholder:text-red-700" : "border-primary-black text-zinc-800 placeholder:text-zinc-400"} transition-all duration-300`}
          id="message"
          name="message"
          placeholder="Write your message"
          rows={5}
          required
        ></textarea>
        <FormActions isClicked={isClicked} />
      </form>
      <Modal open={!!sentStatus} onClose={() => setSentStatus(null)}>
        <div>
          {sentStatus === STATUS.SUCCESS && (
            <>
              <div className="flex-center w-full">
                <CheckIcon className="h-20 w-20" />
              </div>
              <p>Gmail compose opened. Send your message there!</p>
            </>
          )}
          {sentStatus === STATUS.ERROR && (
            <>
              <div className="flex-center w-full">
                <ErrorIcon className="h-20 w-20" />
              </div>
              <p>Oops! Something went wrong. Please try again.</p>
            </>
          )}
        </div>
      </Modal>
    </>
  );
}
