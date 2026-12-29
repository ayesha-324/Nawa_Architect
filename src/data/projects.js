export const projects = [
  "Mangan Daas House",
  "Israr Khan Project",
  "Satram Das House",
  "Younas Plaza",
  "Kamran House",
  "Hammad House",
  "Mazen School",
  "Abdulrahman",
]
  .map((name, i) => [name, "3D Exteriors", "n" + (i + 1) + ".webp"])
  .concat([
    ["Floor Plan", "2D Drawings", "drawing2.webp"],
    ["Technical Drawing", "2D Drawings", "drawing4.webp"],
  ]);
export const slides = [5, 3, 2, 4].map((index) => ({
  index,
  name: projects[index][0],
  src: projects[index][2],
}));
