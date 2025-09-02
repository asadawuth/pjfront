import LayoutBeforeLogin from "../../component/login/LayoutBeforeLogin";
export default function Resetpassword() {
  return (
    <>
      <LayoutBeforeLogin>
        <form className="space-y-4">
          <div>
            <input
              type="password"
              placeholder="Newpassword"
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
            />
            <input
              type="password"
              placeholder="Comfirmnewpassword"
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
            />
          </div>
        </form>
      </LayoutBeforeLogin>
    </>
  );
}
