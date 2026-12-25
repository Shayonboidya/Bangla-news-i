"use client"
import { signOut, useSession } from '@/lib/auth-client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

const UserInfoPage = () => {
    const { data: session, isPending, error } = useSession();
    const router = useRouter();
    // console.log(session);
    if (isPending) return <p>loading...</p>
    if (error) return <p>{error?.message}</p>

    const handelSignOut = async () => {

        await signOut({
            fetchOptions: {
                onSuccess: () => {
                    router.push("/sign-in"); // redirect to login page
                },
            },
        });
        toast.success("Log out successfully.");
    }

    return (
        <div>
            {
                session?.user ?
                    <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto">
                        <Link href={`/profile`}>
                            <h2>Welcome Mr. {session?.user?.name}</h2>
                        </Link>
                        <button
                            onClick={() => handelSignOut()}
                            className="btn bg-red-600 hover:bg-red-700 border-red-600 text-white flex-1 sm:flex-none">
                            সাইন আউট
                        </button>
                    </div> :
                    <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto">
                        <Link href={"/sign-in"} className="btn btn-outline border-gray-300 text-gray-700 hover:bg-gray-100 flex-1 sm:flex-none">
                            সাইন ইন
                        </Link>

                        <Link href={"/sign-up"} className="btn bg-red-600 hover:bg-red-700 border-red-600 text-white flex-1 sm:flex-none">
                            সাইন আপ
                        </Link>
                    </div>
            }

        </div>
    );
};

export default UserInfoPage;