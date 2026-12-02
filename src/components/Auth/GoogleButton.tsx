import useAuthStore from "@/store/auth/auth.store";
import { GoogleLogin } from "@react-oauth/google";

type TextType = "signin_with" | "signup_with" | "continue_with" | "signin" | undefined;

const GoogleButton = ({ text }: { text: TextType }) => {
  const googleLogin = useAuthStore((state) => state.googleLogin);

  // Match the auth card's content width (max-w-sm minus padding), capped for small screens.
  const width = () => Math.max(200, Math.min(320, window.innerWidth - 96));

  return (
    <div className="flex justify-center">
      <GoogleLogin
        onSuccess={googleLogin}
        onError={() => console.log("Login Failed")}
        auto_select
        shape="rectangular"
        theme="filled_black"
        width={width()}
        text={text}
        useOneTap
      />
    </div>
  );
};

export default GoogleButton;
