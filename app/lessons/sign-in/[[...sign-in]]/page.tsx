import { SignIn } from "@clerk/nextjs";

export default function LessonsSignInPage() {
  return (
    <div className="flex justify-center py-14 sm:py-20">
      <SignIn />
    </div>
  );
}
