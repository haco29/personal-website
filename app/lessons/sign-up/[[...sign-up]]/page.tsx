import { SignUp } from "@clerk/nextjs";

// Sign-up is invite-only in Clerk: students reach this page from their invitation email.
export default function LessonsSignUpPage() {
  return (
    <div className="flex justify-center py-14 sm:py-20">
      <SignUp />
    </div>
  );
}
