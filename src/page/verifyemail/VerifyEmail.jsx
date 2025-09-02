import LayoutBeforeLogin from "../../component/login/LayoutBeforeLogin";
export default function VerifyEmail() {
  return (
    <>
      <LayoutBeforeLogin text="verifyemail">
        <form className="space-y-4">
          <div>
            <input
              type="text"
              placeholder="Email"
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
            />
          </div>
        </form>
      </LayoutBeforeLogin>
    </>
  );
}
