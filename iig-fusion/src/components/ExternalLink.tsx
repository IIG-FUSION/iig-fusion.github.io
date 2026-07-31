import type React from "react";

type Props = React.ComponentPropsWithoutRef<"a">;
function ExternalLink(props: Props) {
  return (
    <a {...props} target="_blank" rel="noopener noreferrer">
      {props.children}
    </a>
  );
}

export default ExternalLink;
