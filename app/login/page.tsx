import { login } from './actions'

export default async function LoginPage(props: {
    searchParams: Promise<{ message: string; error: string }>
}) {
    const searchParams = await props.searchParams;

    return (
        <div className="flex min-h-screen items-center justify-center bg-black text-white">
            <form className="flex w-full max-w-md flex-col gap-4 rounded-lg bg-zinc-900 p-8 shadow-lg border border-zinc-800">
                <h1 className="text-2xl font-bold text-[#D4F223] mb-4">Admin Login</h1>

                {searchParams.error && (
                    <div className="bg-red-900/50 border border-red-500 text-red-200 p-3 rounded mb-4 text-sm">
                        {searchParams.error}
                    </div>
                )}

                <label className="text-sm font-medium text-gray-300" htmlFor="email">Email</label>
                <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="rounded border border-zinc-700 bg-black p-2 text-white focus:border-[#D4F223] focus:outline-none"
                />

                <label className="text-sm font-medium text-gray-300" htmlFor="password">Password</label>
                <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    className="rounded border border-zinc-700 bg-black p-2 text-white focus:border-[#D4F223] focus:outline-none"
                />

                <button
                    formAction={login}
                    className="mt-4 rounded bg-[#D4F223] p-2 font-bold text-black hover:bg-[#b8d21f] transition-colors cursor-pointer"
                >
                    Log in
                </button>
            </form>
        </div>
    )
}
