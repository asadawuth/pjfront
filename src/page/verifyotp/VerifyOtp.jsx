import OtpInput from "react-otp-input";
import { useState } from "react";
import LayoutBeforeLogin from "../../component/login/LayoutBeforeLogin";
export default function VerifyOtp() {
  const [otpConfirm, setOtpConfirm] = useState("");
  console.log(otpConfirm);
  return (
    <>
      <LayoutBeforeLogin text="otp">
        <div className="flex justify-center space-x-4">
          <OtpInput
            value={otpConfirm}
            onChange={(otp) => setOtpConfirm(otp)}
            numInputs={4}
            renderSeparator={null}
            renderInput={(props) => (
              <input
                {...props}
                inputMode="numeric"
                pattern="[0-9]*"
                onKeyDown={(e) => {
                  if (
                    !/[0-9]/.test(e.key) &&
                    e.key !== "Backspace" &&
                    e.key !== "Tab"
                  ) {
                    e.preventDefault();
                  }
                }}
                style={{
                  width: "4rem",
                  height: "4rem",
                  fontSize: "1.5rem",
                  color: "#166534",
                  border: "2px solid #22c55e",
                  borderRadius: "8px",
                  textAlign: "center",
                }}
              />
            )}
          />
        </div>
      </LayoutBeforeLogin>
    </>
  );
}
