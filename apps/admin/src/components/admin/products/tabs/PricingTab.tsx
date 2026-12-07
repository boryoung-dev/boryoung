"use client";

import { useState, useEffect } from "react";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import { Plus, Trash2, Save, Loader2 } from "lucide-react";
import Select from "@/components/ui/Select";
import { useToast } from "@/components/ui/Toast";

interface PriceItem {
  id?: string;
  name: string;
  description: string;
  price: number | null;
  priceType: string;
  season: string;
  validFrom: string;
  validTo: string;
  isDefault: boolean;
  isActive: boolean;
}

interface Props {
  productId?: string;
  priceOptions: any[];
  onPendingChange?: (options: any[]) => void;
}

export function PricingTab({ productId, priceOptions: initial, onPendingChange }: Props) {
  const { authHeaders } = useAdminAuth();
  const { toast } = useToast();
  const [options, setOptions] = useState<PriceItem[]>(
    initial.length > 0
      ? initial.map((o: any) => ({
          id: o.id,
          name: o.name,
          description: o.description || "",
          price: o.price,
          priceType: o.priceType || "PER_PERSON",
          season: o.season || "",
          validFrom: o.validFrom ? new Date(o.validFrom).toISOString().slice(0, 10) : "",
          validTo: o.validTo ? new Date(o.validTo).toISOString().slice(0, 10) : "",
          isDefault: o.isDefault || false,
          isActive: o.isActive ?? true,
        }))
      : []
  );
  const [saving, setSaving] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  const isNewMode = !productId && !!onPendingChange;

  useEffect(() => {
    if (isNewMode) onPendingChange?.(options);
  }, [options]);

  const markChanged = () => setHasChanges(true);

  const addOption = () => {
    setOptions((prev) => [
      ...prev,
      { name: "", description: "", price: null, priceType: "PER_PERSON", season: "", validFrom: "", validTo: "", isDefault: false, isActive: true },
    ]);
    markChanged();
  };

  const removeOption = (index: number) => {
    setOptions((prev) => prev.filter((_, i) => i !== index));
    markChanged();
  };

  const updateOption = (index: number, field: string, value: any) => {
    setOptions((prev) =>
      prev.map((opt, i) => (i === index ? { ...opt, [field]: value } : opt))
    );
    markChanged();
  };

  const handleSave = async () => {
    if (!productId) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/products/${productId}/price-options`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", ...authHeaders } as any,
        body: JSON.stringify({
          priceOptions: options.map((opt) => ({
            name: opt.name,
            description: opt.description,
            price: opt.price ?? 0,
            priceType: opt.priceType,
            season: opt.season,
            validFrom: opt.validFrom || null,
            validTo: opt.validTo || null,
            isDefault: opt.isDefault,
            isActive: opt.isActive,
          })),
        }),
      });
      const data = await res.json();
      if (data.success) {
        const saved = Array.isArray(data.priceOptions) ? data.priceOptions : [];
        setOptions(
          saved.map((o: any) => ({
            id: o.id,
            name: o.name,
            description: o.description || "",
            price: o.price,
            priceType: o.priceType || "PER_PERSON",
            season: o.season || "",
            validFrom: o.validFrom ? new Date(o.validFrom).toISOString().slice(0, 10) : "",
            validTo: o.validTo ? new Date(o.validTo).toISOString().slice(0, 10) : "",
            isDefault: o.isDefault || false,
            isActive: o.isActive ?? true,
          }))
        );
        setHasChanges(false);
        toast(
          saved.length === 0 ? "가격 옵션을 모두 삭제했습니다" : "가격 옵션이 저장되었습니다",
          "success"
        );
      } else {
        toast(data.error || "저장 실패", "error");
      }
    } catch {
      toast("가격 옵션 저장 중 오류가 발생했습니다", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4">
      {isNewMode && (
        <div className="flex items-start gap-2 p-3 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-800">
          <span className="flex-shrink-0">!</span>
          <p>가격 옵션은 선택 사항입니다. 추가하면 상품 등록 시 함께 저장되고, 비워 두면 기본 가격만 사용됩니다.</p>
        </div>
      )}
      {!isNewMode && (
        <div className="flex items-start gap-2 p-3 bg-amber-50 border border-amber-200 rounded-lg text-sm text-amber-800">
          <span className="flex-shrink-0">!</span>
          <p>가격 옵션 변경 후에는 이 섹션 하단의 <b>가격 옵션 저장</b> 버튼을 눌러야 반영됩니다. 기본정보 저장 버튼과 별개입니다. 옵션을 모두 지운 뒤에도 이 버튼으로 빈 목록을 저장하면 기존 가격 옵션이 삭제됩니다.</p>
        </div>
      )}

      {options.map((opt, idx) => (
        <div key={idx} className="border rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold text-gray-700">옵션 {idx + 1}</span>
            <button onClick={() => removeOption(idx)} className="p-1 text-gray-400 hover:text-red-600">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">옵션명</label>
              <input type="text" value={opt.name} onChange={(e) => updateOption(idx, "name", e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" placeholder="1인실 추가" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">가격 (원)</label>
              <input type="number" value={opt.price ?? ""} onChange={(e) => { const val = e.target.value; updateOption(idx, "price", val === "" ? null : parseInt(val)); }} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">가격 유형</label>
              <Select value={opt.priceType} onChange={(val) => updateOption(idx, "priceType", val)} options={[{ value: "PER_PERSON", label: "1인당" }, { value: "PER_ROOM", label: "1실당" }, { value: "ADDITIONAL", label: "추가" }]} className="w-full" />
            </div>
            <div className="md:col-span-2 lg:col-span-3">
              <label className="block text-xs font-medium text-gray-600 mb-1">옵션 설명</label>
              <input type="text" value={opt.description} onChange={(e) => updateOption(idx, "description", e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" placeholder="옵션에 대한 상세 설명" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">시즌</label>
              <Select value={opt.season} onChange={(val) => updateOption(idx, "season", val)} options={[{ value: "", label: "전체 시즌" }, { value: "PEAK", label: "성수기" }, { value: "REGULAR", label: "일반" }, { value: "OFF", label: "비수기" }]} className="w-full" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">유효 시작일</label>
              <input type="date" value={opt.validFrom} onChange={(e) => updateOption(idx, "validFrom", e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">유효 종료일</label>
              <input type="date" value={opt.validTo} onChange={(e) => updateOption(idx, "validTo", e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
            </div>
            <div className="flex items-end gap-4">
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={opt.isDefault} onChange={(e) => updateOption(idx, "isDefault", e.target.checked)} />
                기본옵션
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={opt.isActive} onChange={(e) => updateOption(idx, "isActive", e.target.checked)} />
                활성
              </label>
            </div>
          </div>
        </div>
      ))}

      <button onClick={addOption} className="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-gray-300 rounded-lg text-sm text-gray-500 hover:border-blue-400 hover:text-blue-600">
        <Plus className="w-4 h-4" /> 가격 옵션 추가
      </button>

      {!isNewMode && options.length === 0 && (
        <p className="text-sm text-gray-500">
          가격 옵션이 없습니다. 가격 옵션 저장을 누르면 이 상품의 기존 옵션이 모두 삭제되고 기본 가격만 남습니다.
        </p>
      )}

      {/* 편집 모드에서는 옵션이 0개여도 저장 버튼을 유지한다. */}
      {!isNewMode && (
        <div className="flex justify-end">
          <button
            onClick={handleSave}
            disabled={saving || (options.length > 0 && !hasChanges)}
            className="flex items-center gap-2 px-5 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saving ? (<><Loader2 className="w-4 h-4 animate-spin" /> 저장 중...</>) : (<><Save className="w-4 h-4" /> 가격 옵션 저장</>)}
          </button>
        </div>
      )}
    </div>
  );
}
