"use client";

import Rating from "@mui/material/Rating";

interface StarRatingProps {
  rating: number;
  precision?: number;
  size?: "small" | "medium" | "large";
}

export default function StarRating({ rating, precision = 0.1, size = "medium" }: StarRatingProps) {
  return (
    <Rating
      name="read-only-rating"
      value={rating}
      precision={precision}
      readOnly
      size={size}
      sx={{
        "& .MuiRating-iconFilled": {
          color: "#f97316", // برتقالي (Tailwind orange-500)
        },
        "& .MuiRating-iconEmpty": {
          color: "#d1d5db", // رمادي فاتح (Tailwind gray-300)
        },
      }}
    />
  );
}
