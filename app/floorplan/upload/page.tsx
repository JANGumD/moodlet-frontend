"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function FloorplanUploadPage() {
  const router = useRouter();

  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // ===============================
  // 파일 선택
  // ===============================
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  // ===============================
  // 업로드 요청
  // ===============================
  const handleUpload = async () => {
    if (!file) {
      alert("파일을 선택하세요!");
      return;
    }

    setLoading(true);

    const form = new FormData();
    form.append("file", file);

    try {
      const res = await fetch("http://localhost:8000/api/floorplan/upload", {
        method: "POST",
        body: form,
      });

      if (!res.ok) {
        setLoading(false);
        alert("업로드 실패");
        return;
      }

      const data = await res.json();
      setLoading(false);

      if (!data.fp_id) {
        alert("업로드 실패: fp_id 없음");
        return;
      }

      // 업로드 성공
      alert(`업로드 완료! FP_ID = ${data.fp_id}`);

      // ===============================
      // 업로드 완료 → 가구 선택 페이지로 이동
      // ===============================
      router.push(`/furniture/select?fp_id=${data.fp_id}`);

    } catch (err) {
      console.error(err);
      setLoading(false);
      alert("업로드 중 오류 발생");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">평면도 업로드</h1>

      {/* 파일 입력 */}
      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="mb-4"
      />

      {/* 미리보기 */}
      {preview && (
        <img
          src={preview}
          alt="preview"
          className="w-80 mb-4 border shadow"
        />
      )}

      {/* 업로드 버튼 */}
      <button
        onClick={handleUpload}
        disabled={loading}
        className="bg-black text-white px-4 py-2 rounded"
      >
        {loading ? "업로드 중..." : "업로드"}
      </button>
    </div>
  );
}
