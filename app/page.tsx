"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import styles from "./page.module.css";
import ReactFullpage from "@fullpage/react-fullpage";
import { signOut, useSession } from "next-auth/react";

type Stall = {
  id: number;
  stallNumber: string;
  location: string;
  isReserved: boolean;
};

export default function Home() {
  const { data: session } = useSession();
  const [selectedStallId, setSelectedStallId] = useState<number | null>(null);
  const [stalls, setStalls] = useState<Stall[]>([]);
  const [message, setMessage] = useState("");
  const selectedStall = stalls.find((s) => s.id === selectedStallId);

  const loadStalls = async () => {
    try {
      const res = await fetch("/api/slots");
      if (!res.ok) throw new Error();
      setStalls(await res.json());
    } catch {
      setMessage("โหลดข้อมูลแผงไม่สำเร็จ");
    }
  };

  useEffect(() => {
    loadStalls();
  }, []);

  const handleBooking = async (stallId: number) => {
    const res = await fetch("/api/reservations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slotId: stallId }),
    });
    setMessage(res.ok ? "จองสำเร็จ!" : "จองไม่สำเร็จ: " + (await res.json()).error);
    await loadStalls();
  };

  return (
    <ReactFullpage
      credits={{ enabled: false }}
      licenseKey={""}
      navigation
      scrollingSpeed={1000}
      scrollOverflow={false}
      normalScrollElements="input,button,select,textarea,.scrollBox"
      render={() => (
        <ReactFullpage.Wrapper>
          {/* ---------- Section 1 ---------- */}
          <div className="section">
            <div className={styles.page}>
              <main className={styles.main}>
                <div className={styles.textContainer}>
                  <h1 className={styles.title}>
                    <span className={styles.colorY}>Market</span>
                  </h1>
                  <p className={styles.subtitle}>Wat laew beaw dauy</p>
                </div>

                <div className={styles.img}>
                  <Image
                    className={styles.php1}
                    src="/p1.svg"
                    alt="Ph logomark"
                    fill
                    style={{ objectFit: "contain" }}
                  />
                </div>
              </main>
            </div>
          </div>

          {/* ---------- Section 2 ---------- */}
          <div className="section">
            <div className={styles.page}>
              <main className={styles.main}>
                <div className={styles.textContainer1}>
                  <h1 className={styles.title1}>
                    <span className={styles.colorY}>Market</span>
                  </h1>
                  <p className={styles.subtitle1}>Wat laew beaw dauy</p>
                </div>

                <div className={styles.img}>
                  <Image
                    className={styles.php2}
                    src="/p2.svg"
                    alt="Ph logomark"
                    fill
                    style={{ objectFit: "contain" }}
                  />
                </div>

                <div className={styles.imageBox}>
                  <div className={styles.imageTrack}>
                    <Image src="/ps1.svg" width={250} height={250} alt="1" />
                    <Image src="/ps2.svg" width={250} height={250} alt="2" />
                    <Image src="/ps3.svg" width={250} height={250} alt="3" />
                    <Image src="/ps4.svg" width={250} height={250} alt="4" />
                    <Image src="/ps5.svg" width={250} height={250} alt="5" />
                    <Image src="/ps6.svg" width={250} height={250} alt="6" />
                    <Image src="/ps7.svg" width={250} height={250} alt="7" />
                  </div>

                  <div className={styles.imageTrack}>
                    <Image src="/ps1.svg" width={250} height={250} alt="1" />
                    <Image src="/ps2.svg" width={250} height={250} alt="2" />
                    <Image src="/ps3.svg" width={250} height={250} alt="3" />
                    <Image src="/ps4.svg" width={250} height={250} alt="4" />
                    <Image src="/ps5.svg" width={250} height={250} alt="5" />
                    <Image src="/ps6.svg" width={250} height={250} alt="6" />
                    <Image src="/ps7.svg" width={250} height={250} alt="7" />
                  </div>
                </div>

                <div className={styles.marketText}>
                  <p>
                    This isn’t just a market — it’s a space powered by ideas and
                    technology. <br />
                    Book your spot in just one click, explore stores through an
                    interactive smart map, <br />
                    and connect everyone in the community through a sleek and
                    intelligent online system.
                  </p>
                </div>
              </main>
            </div>
          </div>

          {/* ---------- Section 3 ---------- */}
          <div className="section">
              <div className={styles.page}>
                <main className={styles.main}>
                  <div className={styles.textContainer2}>
                    <h1 className={styles.title2}>
                      <span className={styles.colorY}>Reserve </span>
                    </h1>
                    <p className={styles.subtitle2}>Wat laew beaw dauy</p>
                  </div>

                  {/* ---------- Grid Market Map ---------- */}
                  <div className={styles.marketWrapper}>
                    {/* ---------- Grid ---------- */}
                    <div className={styles.marketGrid}>
                      {stalls.map((stall) => (
                        <button
                          key={stall.id}
                          className={`${styles.stall} ${stall.isReserved ? styles.reserved : ""}`}
                          onClick={() => {
                            setSelectedStallId(stall.id);
                            setMessage("");
                          }}
                        >
                          {stall.stallNumber}
                          <br />
                          {stall.isReserved ? "จองแล้ว" : "ว่าง"}
                        </button>
                      ))}
                    </div>

                    {/* ---------- Info Panel ---------- */}
                    <div className={styles.infoPanel}>
                      {!selectedStall && <p>เลือกช่องร้านเพื่อดูข้อมูล</p>}
                      {selectedStall && !session && <p>กรุณา Login/Sign Up เพื่อดูข้อมูลและจองร้าน</p>}
                      {selectedStall && session && (
                        <>
                          <h3>แผง {selectedStall.stallNumber}</h3>
                          <p>ที่ตั้ง: {selectedStall.location}</p>
                          <p>สถานะ: {selectedStall.isReserved ? "จองแล้ว" : "ว่าง"}</p>
                          <button
                            disabled={selectedStall.isReserved}
                            onClick={() => handleBooking(selectedStall.id)}
                          >
                            จองร้านนี้
                          </button>
                        </>
                      )}
                      <p role="status">{message}</p>
                    </div>
                  </div>

                  {/* ---------- Login/Register Buttons ---------- */}
                  <div className={styles.authButtons}>
                    {session ? (
                      <button onClick={() => signOut()}>Logout</button>
                    ) : (
                      <>
                        <button onClick={() => (window.location.href = "/login")}>Login</button>
                        <button onClick={() => (window.location.href = "/register")}>Register</button>
                      </>
                    )}
                  </div>
                </main>
              </div>
            </div>
        </ReactFullpage.Wrapper>
      )}
    />
  );
}
