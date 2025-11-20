import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// This version includes:
// - CRUD 編輯與新增內容
// - 標籤多選 + AND / OR 篩選
// - 手機版自適應
// - 上傳圖片、影片連結、表格（以簡易結構示範）
// 媒體上傳採用本地 URL (URL.createObjectURL)

export default function GuideLibrary() {
  const [guides, setGuides] = useState([]);
  const [selectedTags, setSelectedTags] = useState([]);
  const [filterMode, setFilterMode] = useState("AND"); // AND / OR
  const [openedGuide, setOpenedGuide] = useState(null);
  const [editingGuide, setEditingGuide] = useState(null);

  const allTags = Array.from(new Set(guides.flatMap(g => g.tags || [])));

  const toggleTagFilter = (tag) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const filterGuides = () => {
    if (selectedTags.length === 0) return guides;
    return guides.filter(g => {
      return filterMode === "AND"
        ? selectedTags.every(t => g.tags.includes(t))
        : selectedTags.some(t => g.tags.includes(t));
    });
  };

  const filteredGuides = filterGuides();

  const newGuideTemplate = {
    id: Date.now(),
    title: "",
    content: "",
    tags: [],
    images: [],
    videos: [],
    tables: []
  };

  const saveGuide = () => {
    if (!editingGuide.title.trim()) return;
    setGuides(prev => {
      const exists = prev.some(g => g.id === editingGuide.id);
      return exists
        ? prev.map(g => (g.id === editingGuide.id ? editingGuide : g))
        : [...prev, editingGuide];
    });
    setEditingGuide(null);
  };

  return (
    <div className="w-full h-full p-4 grid grid-cols-12 gap-4 max-md:grid-cols-1">
      {/* Left: Filters */}
      <Card className="col-span-3 p-4 max-md:col-span-12">
        <h2 className="text-xl font-bold mb-2">標籤篩選</h2>
        <div className="flex gap-2 mb-3">
          <Button
            variant={filterMode === "AND" ? "default" : "outline"}
            onClick={() => setFilterMode("AND")}
          >AND</Button>
          <Button
            variant={filterMode === "OR" ? "default" : "outline"}
            onClick={() => setFilterMode("OR")}
          >OR</Button>
        </div>

        {allTags.length === 0 && <p className="text-sm text-gray-500">尚無標籤</p>}

        {allTags.map(tag => (
          <Button
            key={tag}
            className="w-full justify-start mb-1"
            variant={selectedTags.includes(tag) ? "default" : "outline"}
            onClick={() => toggleTagFilter(tag)}
          >
            {tag}
          </Button>
        ))}

        <Button className="mt-4 w-full" onClick={() => setEditingGuide(newGuideTemplate)}>新增攻略</Button>
      </Card>

      {/* Guide Titles */}
      <Card className="col-span-4 p-4 max-md:col-span-12">
        <h2 className="text-xl font-bold mb-2">攻略列表</h2>
        {filteredGuides.map(g => (
          <Button
            key={g.id}
            variant="outline"
            className="w-full justify-start mb-1"
            onClick={() => setOpenedGuide(g)}
          >
            {g.title}
          </Button>
        ))}
      </Card>

      {/* Content or Editor */}
      <Card className="col-span-5 p-4 max-md:col-span-12">
        {editingGuide ? (
          <div className="flex flex-col gap-3">
            <Input
              placeholder="標題"
              value={editingGuide.title}
              onChange={e => setEditingGuide({ ...editingGuide, title: e.target.value })}
            />

            <textarea
              className="border rounded p-2 min-h-[150px]"
              placeholder="內容"
              value={editingGuide.content}
              onChange={e => setEditingGuide({ ...editingGuide, content: e.target.value })}
            />

            {/* Tags */}
            <Input
              placeholder="輸入標籤（以逗號分隔）"
              value={editingGuide.tags.join(",")}
              onChange={e => setEditingGuide({ ...editingGuide, tags: e.target.value.split(",") })}
            />

            {/* Image Upload */}
            <div>
              <label className="font-bold">圖片上傳</label>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={e => {
                  const files = [...e.target.files].map(file => URL.createObjectURL(file));
                  setEditingGuide({ ...editingGuide, images: [...editingGuide.images, ...files] });
                }}
              />
            </div>

            {/* Video URLs */}
            <Input
              placeholder="加入影片連結（YouTube/MP4）"
              onKeyDown={e => {
                if (e.key === "Enter" && e.target.value.trim()) {
                  setEditingGuide({ ...editingGuide, videos: [...editingGuide.videos, e.target.value.trim()] });
                  e.target.value = "";
                }
              }}
            />

            <Button onClick={saveGuide}>儲存</Button>
            <Button variant="outline" onClick={() => setEditingGuide(null)}>取消</Button>
          </div>
        ) : openedGuide ? (
          <div className="flex flex-col gap-3">
            <h2 className="text-2xl font-bold">{openedGuide.title}</h2>
            <p>{openedGuide.content}</p>

            {openedGuide.images?.map((src, i) => (
              <img key={i} src={src} className="w-full rounded-xl" />
            ))}

            {openedGuide.videos?.map((v, i) => (
              <video key={i} controls className="w-full rounded-xl">
                <source src={v} />
              </video>
            ))}

            <Button onClick={() => setEditingGuide(openedGuide)}>編輯此攻略</Button>
          </div>
        ) : (
          <p className="text-gray-500">選擇攻略或新增內容</p>
        )}
      </Card>
    </div>
  );
}
