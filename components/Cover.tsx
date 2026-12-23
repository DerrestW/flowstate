import Image from "next/image";
import type { ReactNode } from "react";
import styles from "./Cover.module.css";

type CoverProps = {
  title: string;
  description: string;
  photo: string;
  alt: string;
  intro?: ReactNode;
  children?: ReactNode;
};

export function Cover({ title, description, photo, alt, intro, children }: CoverProps) {
  return (
    <header className={styles.frame}>
      <div className={styles.cover}>
        <div className={styles.copy}>
          {intro}
          <h1>{title}</h1>
          <p>{description}</p>
          {children && <div className={styles.actions}>{children}</div>}
        </div>
        <div className={styles.photo}>
          <Image priority fill src={photo} alt={alt} sizes="(max-width: 820px) 96vw, (max-width: 1280px) 50vw, 640px" />
        </div>
      </div>
    </header>
  );
}
