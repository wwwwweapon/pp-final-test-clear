import React from "react";
import { COLORS } from "../config";

interface Props {
  steps: number;
  time: number;
  onPlayAgain: () => void;
}

function formatTime(ms: number): string {
  const totalSec = Math.floor(ms / 1000);
  const min = Math.floor(totalSec / 60);
  const sec = totalSec % 60;
  return `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

const F = "'ZCOOL KuaiLe', cursive, sans-serif";

export const GameOver: React.FC<Props> = ({ steps, time, onPlayAgain }) => {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: COLORS.overlay,
        backdropFilter: "blur(8px)",
        zIndex: 10,
        borderRadius: "12px",
        animation: "fadeIn 0.3s ease",
      }}
    >
      <div
        style={{
          position: "relative",
          background: "linear-gradient(135deg, #ECE8DF, #DFD8CC)",
          borderRadius: "24px",
          padding: "24px 32px 26px",
          textAlign: "center",
          boxShadow: "0 10px 36px rgba(60, 50, 40, 0.35)",
          maxWidth: "320px",
          animation: "popIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
        }}
      >
        <div style={{ fontSize: "48px", lineHeight: 1, marginBottom: "2px" }}>
          🎉
        </div>
        <h2
          style={{
            fontFamily: F,
            color: "#8B7860",
            margin: "0 0 12px",
            fontSize: "26px",
            letterSpacing: "3px",
          }}
        >
          恭喜找到宝藏！
        </h2>

        {/* ── 通关印章 ── */}
        <div
          className="clear-stamp"
          style={{
            display: "inline-block",
            padding: "8px 24px 10px",
            border: "4px solid #B8957A",
            borderRadius: "18px",
            background: "linear-gradient(135deg, #F5EFE3, #E4D9C6)",
            color: "#8B7860",
            fontFamily: F,
            fontSize: "32px",
            letterSpacing: "10px",
            textIndent: "10px",
            boxShadow:
              "0 6px 18px rgba(160, 130, 100, 0.30), inset 0 0 0 2px rgba(184, 149, 122, 0.30)",
          }}
        >
          通关
        </div>

        <div
          style={{
            fontFamily: F,
            fontSize: "16px",
            color: "#9B8B78",
            margin: "14px 0 0",
            letterSpacing: "2px",
          }}
        >
          小兔的冒险之旅，圆满完成！
        </div>

        <div
          style={{
            fontFamily: F,
            fontSize: "19px",
            color: "#9B8B78",
            marginTop: "10px",
            paddingTop: "10px",
            borderTop: "2px dashed rgba(184, 149, 122, 0.45)",
          }}
        >
          步数 {steps} &nbsp;|&nbsp; 时间 {formatTime(time)}
        </div>

        <div style={{ marginTop: "16px" }}>
          <button
            onClick={onPlayAgain}
            style={{
              padding: "12px 32px",
              borderRadius: "24px",
              border: "3px solid #B8957A",
              background: "transparent",
              color: "#8B7860",
              fontSize: "20px",
              cursor: "pointer",
              fontFamily: F,
              transition: "all 0.12s ease",
            }}
            onMouseEnter={(e) => {
              const t = e.currentTarget;
              t.style.background = "#B8957A";
              t.style.color = "#FFF";
            }}
            onMouseLeave={(e) => {
              const t = e.currentTarget;
              t.style.background = "transparent";
              t.style.color = "#8B7860";
            }}
          >
            ▶ 再玩一次
          </button>
        </div>
      </div>
    </div>
  );
};
