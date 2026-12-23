import type { ComponentProps } from "react";
import type { IconType } from "react-icons";
import { FaJava, FaLinkedinIn } from "react-icons/fa6";
import { LuLayers, LuMail } from "react-icons/lu";
import {
  SiCodeforces,
  SiCplusplus,
  SiCss,
  SiDart,
  SiDjango,
  SiFlutter,
  SiGin,
  SiGit,
  SiGithub,
  SiGo,
  SiHackerrank,
  SiHtml5,
  SiJavascript,
  SiJupyter,
  SiLeetcode,
  SiMysql,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiTelegram,
  SiTypescript,
} from "react-icons/si";
import type { IconName } from "@/data/portfolio";

const icons: Record<IconName, IconType> = {
  python: SiPython,
  django: SiDjango,
  cpp: SiCplusplus,
  go: SiGo,
  gin: SiGin,
  java: FaJava,
  typescript: SiTypescript,
  javascript: SiJavascript,
  php: SiPhp,
  dart: SiDart,
  flutter: SiFlutter,
  html: SiHtml5,
  css: SiCss,
  mysql: SiMysql,
  postgresql: SiPostgresql,
  git: SiGit,
  jupyter: SiJupyter,
  architecture: LuLayers,
  github: SiGithub,
  linkedin: FaLinkedinIn,
  telegram: SiTelegram,
  mail: LuMail,
  leetcode: SiLeetcode,
  codeforces: SiCodeforces,
  hackerrank: SiHackerrank,
};

type IconProps = ComponentProps<IconType> & { name: IconName };

/** Renders a decorative icon by name. Pair it with visible text or an aria-label. */
export function Icon({ name, ...props }: IconProps) {
  const Component = icons[name];
  return <Component aria-hidden="true" focusable="false" {...props} />;
}
