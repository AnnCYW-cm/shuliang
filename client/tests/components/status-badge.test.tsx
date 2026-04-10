import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { StatusBadge } from "@/components/content/status-badge";

describe("StatusBadge", () => {
  it("renders draft status", () => {
    render(<StatusBadge status="draft" />);
    expect(screen.getByText("草稿")).toBeInTheDocument();
  });

  it("renders ready status", () => {
    render(<StatusBadge status="ready" />);
    expect(screen.getByText("就绪")).toBeInTheDocument();
  });

  it("renders published status", () => {
    render(<StatusBadge status="published" />);
    expect(screen.getByText("已发布")).toBeInTheDocument();
  });
});
