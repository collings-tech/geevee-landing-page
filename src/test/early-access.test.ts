import { describe, expect, it } from "vitest";
import { earlyAccessSchema } from "@/lib/early-access";

describe("Agent signup validation", () => {
  it("accepts a complete Australian agent application", () => {
    const result = earlyAccessSchema.safeParse({
      name: "Caleb Martin",
      email: "caleb@collings.com.au",
      phone: "+61 412 345 678",
      agency_name: "Collings Real Estate",
      role: "Sales Agent",
      current_crm: "Rex",
      agency_size: "6 to 15 agents",
      accepted_terms: true,
      marketing_consent: true,
    });
    expect(result.success).toBe(true);
  });

  it("rejects missing required fields and invalid email or phone", () => {
    const result = earlyAccessSchema.safeParse({
      name: " ",
      email: "not-an-email",
      phone: "123",
      agency_name: "",
      role: "",
      accepted_terms: false,
      marketing_consent: false,
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      const fields = result.error.issues.map((i) => i.path[0]);
      expect(fields).toContain("name");
      expect(fields).toContain("email");
      expect(fields).toContain("phone");
      expect(fields).toContain("agency_name");
      expect(fields).toContain("role");
      expect(fields).toContain("accepted_terms");
    }
  });

});
