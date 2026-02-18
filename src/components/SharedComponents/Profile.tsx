"use client";

import { useEffect, useState } from "react";
import axiosInstance from "@/lib/axiosInstance";
import { Play } from "lucide-react";
import Image from "next/image";

export default function ProfilePage() {
  const [userData, setUserData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserInfo = async () => {
      try {
        const endpoint = "https://backend.pikoo.ai/UserInfo/";
        const { data } = await axiosInstance.get(endpoint);
        
        console.log(data);
        setUserData(data);
      } catch (error) {
        console.error("Error fetching user info:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserInfo();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h1>{userData?.name}</h1>
    </div>
  );
}





















// "use client";

// import axiosInstance from "@/lib/axiosInstance";
// import { Play } from "lucide-react";
// import Image from "next/image";

// function Card({
//   label,
//   time,
//   showTag = false,
//   tag,
// }: {
//   label: string;
//   time: string;
//   showTag?: boolean;
//   tag?: string;
// }) {
//   return (
//     <div className="w-full bg-neutral-100 border border-neutral-200 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 hover:bg-neutral-200 transition">
//       {showTag && (
//         <span className="px-3 py-1 text-xs font-medium bg-neutral-200 rounded-lg">
//           {tag}
//         </span>
//       )}

//       <button className="flex items-center gap-2 text-sm font-medium text-neutral-600 hover:text-black transition">
//         <Play size={18} />
//         Play Game
//       </button>

//       <span className="text-[10px] text-neutral-500">{time}</span>
//     </div>
//   );
// }

// function Section({
//   title,
//   children,
// }: {
//   title: string;
//   children: React.ReactNode;
// }) {
//   return (
//     <section className="w-full space-y-4">
//       <h3 className="text-sm text-neutral-500">{title}</h3>
//       <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
//         {children}
//       </div>
//     </section>
//   );
// }

// export default function ProfilePage() {



//     const endpoint = "https://backend.pikoo.ai/UserInfo/"

//      const { data } = await axiosInstance.get<object>(endpoint, {
      
//         console.log(data)

//       });






//   return (
//     <div className="min-h-screen bg-white">
//       <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-10">
        
//         {/* Header */}
//         <div className="flex items-center gap-4">
//           <div className="w-14 h-14 relative rounded-full overflow-hidden">
//             <Image
//               src="https://lh3.googleusercontent.com/a/ACg8ocI3ztcC8V5h6UdooF7X9DtnsPkP7FDSJra9xsH7dPVUJjNH0Q=s96-c"
//               alt="Profile"
//               fill
//               className="object-cover"
//             />
//           </div>

//           <div>
//             <h1 className="text-lg font-medium">Sarah Johnson</h1>
//             <p className="text-sm text-neutral-500">@sarahgames</p>
//           </div>
//         </div>

//         {/* Created By */}
//         <div className="space-y-8">
//           <h2 className="text-base font-medium">Created by you</h2>

//           {/* Games */}
//           <Section title="Games">
//             <Card label="Play Game" time="2 days ago" />
//             <Card label="Play Game" time="5 days ago" />
//             <Card label="Play Game" time="1 month ago" />
//           </Section>

//           {/* Quizzes */}
//           <Section title="Quizzes">
//             <Card showTag tag="Adventure" label="Play Game" time="1 week ago" />
//             <Card showTag tag="Adventure" label="Play Game" time="2 months ago" />
//           </Section>

//           {/* Explainers */}
//           <Section title="Explainers">
//             <Card showTag tag="Racing" label="Play Game" time="2 weeks ago" />
//             <Card showTag tag="Racing" label="Play Game" time="2 months ago" />
//           </Section>

//           {/* Strategy */}
//           <Section title="Strategy">
//             <Card showTag tag="Strategy" label="Play Game" time="3 weeks ago" />
//             <Card showTag tag="Strategy" label="Play Game" time="1 month ago" />
//           </Section>

//           {/* Action */}
//           <Section title="Action">
//             <Card showTag tag="Action" label="Play Game" time="3 months ago" />
//           </Section>
//         </div>
//       </div>
//     </div>
//   );
// }
