import  { useRef } from "react";

export default function Es8() {
    const sectionRef = useRef<HTMLDivElement | null>(null);
    const handleScroll = () => {
        sectionRef.current?.scrollIntoView({ behavior: "smooth" });
    };
    return (
        <div>
            <button
                onClick={handleScroll}
                style={{
                    padding: "10px 20px",
                    margin: "20px",
                    fontSize: "16px",
                    background: "blue",
                    color: "white",
                    borderRadius: "6px",
                    cursor: "pointer",
                }}
            >
                Đi tới phần nội dung
            </button>
            <div style={{ height: "800px", background: "#ca1616ff" }}>
                <h2>Đoạn nội dung phía trên</h2>
            </div>
            <div
                ref={sectionRef}
                style={{
                    height: "300px",
                    background: "orange",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    fontSize: "24px",
                }}
            >
                Nội dung mục tiêu!
            </div>
            <div style={{ height: "800px", background: "#11e026ff" }}>
                <h3>Đoạn cuối trang</h3>
            </div>
        </div>
    );
}
