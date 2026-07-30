import Link from "next/link";
import me from "../app/me.jpg";

export const name = "Shen Nan, Wong";
export const avatar = me;
export const about = (showXCollective = false) => {
  return (
    <>
      Lead Engineer at{" "}
      <a
        href="https://shiftcontrol.io"
        target="_blank"
        rel="noopener noreferrer"
        className="font-normal text-gray-400 dark:text-gray-500 hover:text-neutral-700 dark:hover:text-neutral-200"
      >
        ShiftControl
      </a>
      , where we build an AI-native IT operations platform on Google Workspace
      so growing companies can manage access and SaaS spend without a dedicated
      IT team.
      {showXCollective ? (
        <>
          <br /><br />
          Also running x-collective, a services umbrella for productized brands:
          {" "}
          <a
            href="https://fracxional.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-normal text-gray-400 dark:text-gray-500 hover:text-neutral-700 dark:hover:text-neutral-200"
          >
            <span>fracxional</span>
          </a>
          {" "}for fractional CTO/CPO work,{" "}
          <a
            href="https://w6w.site"
            target="_blank"
            rel="noopener noreferrer"
            className="font-normal text-gray-400 dark:text-gray-500 hover:text-neutral-700 dark:hover:text-neutral-200"
          >
            wxrkflows
          </a>
          {" "}for automation systems,{" "}
          <a
            href="https://nxrratives.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-normal text-gray-400 dark:text-gray-500 hover:text-neutral-700 dark:hover:text-neutral-200"
          >
            nxrratives
          </a>
          {" "}for career coaching, and{" "}
          <a
            href="https://innxvate.org"
            target="_blank"
            rel="noopener noreferrer"
            className="font-normal text-gray-400 dark:text-gray-500 hover:text-neutral-700 dark:hover:text-neutral-200"
          >
            innxvate
          </a>
          {" "}for digital transformation.
        </>
      ) : null}
      </>
    );
};
export const bio = () => {
  return (
    <>
      I'm drawn to deep technical product work and venture: building things
      that compound, then backing founders who do the
      same. I'm also launching small products around Notion, creator tooling,
      and honest career/life transitions. Previously{" "}
      <a
        href="https://www.sayzolo.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="font-normal leading-none text-gray-400 dark:text-gray-500 hover:text-neutral-700 dark:hover:text-neutral-200"
      >
        co-founded ZOLO
      </a>
      , an AI food supply chain startup (Antler-backed). Always interested in
      <Link
        href="/projects"
        prefetch={false}
        className="font-normal leading-none text-gray-400 dark:text-gray-500 hover:text-neutral-700 dark:hover:text-neutral-200"
      >
        {" "}side projects{" "}
      </Link>
      and building in public.
    </>
  );
};
