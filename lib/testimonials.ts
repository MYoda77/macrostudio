export type Testimonial = {
  quote: string;
  author: string;
  role: string;
};

// EDIT: no real testimonials yet — add them here once you have a client quote to use.
// The Testimonials component renders nothing while this is empty, so there's no
// placeholder/fake quote that could accidentally ship to production.
// Example shape:
// { quote: "...", author: "Jane Doe", role: "Founder, Example Co" }
export const TESTIMONIALS: Testimonial[] = [];
