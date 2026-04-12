import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";
import supabase from "../supabase";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useUser } from "../store";
const ForgotPassword = () => {
  const { setUserEmail } = useUser();
  const navigate = useNavigate();
  const validationSchema = Yup.object().shape({
    email: Yup.string().email("Invalid email").required("Email is required"),
  });
  const handleSubmit = async (values) => {
    setUserEmail(values.email);
    const { data, error } = await supabase.auth.resetPasswordForEmail(
      values.email,
      {
        redirectTo: "http://localhost:5173/reset-password",
      },
    );
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Check your email to reset password!");
    values.email = ""; // Clear the email field after submission
  };
  return (
    <div className="w-full font-inter h-dvh bg-[url('/imgs/regBg.png')] bg-center bg-cover size-full justify-center items-center text-gray-900">
      <div className="container w-full h-full flex items-center justify-center">
        <Formik
          initialValues={{ email: "" }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          <Form className="lg:w-[40%] bg-white border p-5 rounded-lg shadow-lg">
            <div className="w-full flex flex-col items-center justify-center">
              <img src="/imgs/logoCap.png" alt="logo" />
              <h1 className="text-3xl font-bold mb-5 uppercase text-center pb-3">
                Forgot password
              </h1>
            </div>
            <div className="w-full py-1 flex flex-col gap-3 justify-center items-center">
              <div className="w-full flex flex-col gap-1">
                <Field
                  name="email"
                  placeholder="Enter your email..."
                  className="w-full border p-2 rounded-lg focus:outline-none focus:border-0 focus:ring-2 focus:ring-firstOrange cursor-pointer"
                />
                <ErrorMessage
                  name="email"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-firstOrange cursor-pointer text-white p-2 rounded-lg hover:bg-firstOrange/90 duration-200 transition-colors"
              >
                Send
              </button>
            </div>
          </Form>
        </Formik>
      </div>
    </div>
  );
};

export default ForgotPassword;
