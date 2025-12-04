"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";

export default function FurnitureSelectPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const fp_id = searchParams.get("fp_id");

  // 고정된 가구 종류 리스트
  const furnitureOptions = [
    { key: "bed", name: "침대" },
    { key: "desk", name: "책상" },
    { key: "chair", name: "의자" },
    { key: "sofa", name: "소파" },
    { key: "wardrobe", name: "옷장" },
    { key: "drawer", name: "서랍장" },
    { key: "bookshelf", name: "책장" },
    { key: "dining_table", name: "식탁" },
    { key: "dressing_table", name: "화장대" },
    { key: "rug", name: "러그" },
  ];

  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (key: string) => {
    if (selected.includes(key)) {
      setSelected(selected.filter((x) => x !== key));
    } else {
      setSelected([...selected, key]);
    }
  };

  // ---------------------------
  // 배치하기 → 곧바로 result 이동
  // ---------------------------
  const handleNext = () => {
    if (!fp_id) {
      alert("FP_ID를 찾을 수 없습니다.");
      return;
    }

    router.push(`/layout/result?fp_id=${fp_id}`);
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">어떤 가구를 배치할까요?</h1>

      <div className="grid grid-cols-2 gap-3">
        {furnitureOptions.map((item) => (
          <div
            key={item.key}
            className={`border p-3 rounded cursor-pointer text-center ${
              selected.includes(item.key)
                ? "bg-black text-white"
                : "bg-white"
            }`}
            onClick={() => toggle(item.key)}
          >
            {item.name}
          </div>
        ))}
      </div>

      <button
        className="mt-6 w-full bg-black text-white py-3 rounded"
        onClick={handleNext}
      >
        배치하기
      </button>
    </div>
  );
}