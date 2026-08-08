export type ProcedureKey =
  | "filling"
  | "crown"
  | "root-canal"
  | "extraction"
  | "wisdom-tooth"
  | "implant"
  | "bone-graft"
  | "deep-cleaning"
  | "whitening"
  | "bridge"
  | "aligners"
  | "braces"
  | "veneers"
  | "dentures"
  | "cleaning";

export interface ProcedureImage {
  label: string;
  imagePath: string | null;
  altText: string;
  explanation: string;
}

export const procedureImages: Record<ProcedureKey, ProcedureImage> = {
  filling: {
    label: "Filling / cavity",
    imagePath: "/procedure-images/filling.png",
    altText: "Diagram comparing a decayed tooth to a tooth with a filling, labeling enamel, dentine, decay, filling, and pulp",
    explanation: "A filling repairs a cavity by removing the decayed part of your tooth and replacing it with a safe, tooth-colored material. The area is numbed first, so you shouldn't feel any pain during the procedure. Afterward, the tooth is protected from further decay and feels completely normal.",
  },
  crown: {
    label: "Crown",
    imagePath: "/procedure-images/crown.png",
    altText: "Diagram showing a damaged tooth reshaped and covered with a replacement crown",
    explanation: "A crown is a cap that fits over a damaged or weakened tooth to restore its shape and protect it from breaking. Your dentist will numb the area, reshape the tooth slightly, and place a temporary crown while your permanent one is custom-made. Once the permanent crown is cemented in, it looks and works just like a natural tooth.",
  },
  "root-canal": {
    label: "Root canal",
    imagePath: "/procedure-images/root-canal.png",
    altText: "Four-step cross-section of a root canal procedure from infected tooth to filled and capped tooth",
    explanation: "A root canal removes the infected tissue inside your tooth to stop pain and save the tooth from being pulled. The area is fully numbed before we start, so most patients say it feels similar to getting a regular filling. After healing, we'll place a crown on top to keep the tooth strong.",
  },
  extraction: {
    label: "Extraction",
    imagePath: "/procedure-images/extraction.png",
    altText: "Four-stage diagram showing tooth decay progression and removal with a dental tool",
    explanation: "An extraction removes a tooth that is too damaged or infected to be saved. We numb the area completely before we begin, so you'll feel some pressure but no pain. A blood clot forms in the socket afterward and is an important part of the healing process — usually complete within a week or two.",
  },
  "wisdom-tooth": {
    label: "Wisdom tooth removal",
    imagePath: "/procedure-images/wisdom-tooth.png",
    altText: "Diagram of seven wisdom tooth impaction types: mesioangular, distoangular, vertical, horizontal, buccoangular, linguoangular, and inverted",
    explanation: "Wisdom teeth are the last set of molars to come in, usually in your late teens or early twenties. When they don't have enough room to grow in straight, they can cause pain, crowding, or infection. Removing them is a routine procedure, and most people recover fully within three to five days.",
  },
  implant: {
    label: "Dental implant",
    imagePath: "/procedure-images/implant.png",
    altText: "Diagram of a dental implant showing the crown, abutment, and implant post in the jawbone",
    explanation: "A dental implant is a small titanium post placed into your jawbone to act as an artificial tooth root. Over a few months it fuses with the bone, and then a crown is attached on top — giving you a replacement tooth that looks, feels, and works like a natural one. Implants are the longest-lasting solution for a missing tooth.",
  },
  "bone-graft": {
    label: "Bone graft",
    imagePath: "/procedure-images/bone-graft.png",
    altText: "Three-step diagram of a bone graft procedure showing bone loss, graft material placement, and membrane covering",
    explanation: "A bone graft adds bone material to your jaw to build it up enough to support a dental implant. We use either your own bone or a safe donor material, and the procedure is done while the area is numbed. Over the following months the graft fuses with your existing bone, creating a solid foundation for the next step.",
  },
  "deep-cleaning": {
    label: "Deep cleaning / scaling & root planing",
    imagePath: "/procedure-images/deep-cleaning.png",
    altText: "Diagram comparing tooth scaling to remove plaque and tartar with root planing along the tooth roots",
    explanation: "Deep cleaning removes tartar buildup from below the gumline that regular brushing and flossing can't reach. We numb the area first so you stay comfortable throughout, and the procedure helps stop gum disease from getting worse. Your gums may feel a little tender for a day or two, but most patients notice significant improvement within a couple of weeks.",
  },
  whitening: {
    label: "Teeth whitening",
    imagePath: "/procedure-images/whitening.png",
    altText: "Photo of a whitening treatment being applied in a dental office",
    explanation: "Professional whitening uses a safe bleaching gel to lighten your teeth by several shades in about an hour. It's much more effective than store-bought strips or trays. Some mild tooth sensitivity for a day or two afterward is normal and goes away on its own.",
  },
  bridge: {
    label: "Bridge",
    imagePath: "/procedure-images/bridge.png",
    altText: "Four-step diagram of a dental bridge procedure from missing tooth to bridge placed in the mouth",
    explanation: "A dental bridge fills the gap left by a missing tooth using a false tooth held in place by crowns on the neighboring teeth. We prepare the adjacent teeth, take impressions for a custom fit, and place a temporary bridge while the permanent one is made. Once cemented in, the bridge restores your smile and makes it easier to chew.",
  },
  aligners: {
    label: "Clear aligners",
    imagePath: "/procedure-images/aligners.png",
    altText: "Photo of a clear aligner tray being placed over the upper teeth",
    explanation: "Clear aligners are a series of custom-made, removable trays that gradually move your teeth into the right position. You switch to a new set of trays every one to two weeks, and they're nearly invisible when worn. Most people complete treatment in six to eighteen months depending on how much movement is needed.",
  },
  braces: {
    label: "Braces",
    imagePath: "/procedure-images/braces.png",
    altText: "Labeled diagram of braces showing archwire, brackets, coil, elastic, and hook components",
    explanation: "Braces use small brackets bonded to your teeth and connected by a wire to gently guide your teeth into the correct position over time. You'll come in for adjustments every four to six weeks, and some mild soreness for a day or two after each visit is normal. Treatment typically takes one to three years depending on how much correction is needed.",
  },
  veneers: {
    label: "Veneers",
    imagePath: "/procedure-images/veneers.png",
    altText: "Diagram of veneers being applied to the front teeth",
    explanation: "Veneers are thin porcelain shells bonded to the front surface of your teeth to improve their shape, color, or size. A small amount of enamel is removed to make room so they fit flush with your other teeth. The result looks completely natural and is a popular choice for fixing chips, staining, or small gaps.",
  },
  dentures: {
    label: "Dentures",
    imagePath: "/procedure-images/dentures.png",
    altText: "Four-panel diagram comparing full dentures, immediate dentures, implant-supported dentures, and partial dentures",
    explanation: "Dentures are removable replacements for missing teeth, available as a full set or a partial set depending on how many teeth need replacing. They're custom-made to fit your mouth comfortably and are designed to look like natural teeth. It usually takes a few weeks to get used to wearing them, and most people adjust without difficulty.",
  },
  cleaning: {
    label: "Regular cleaning",
    imagePath: null,
    altText: "",
    explanation: "A regular cleaning is a preventive visit where a hygienist removes plaque and tartar from your teeth and checks your gum health. It's recommended every six months and is one of the most effective ways to prevent cavities and gum disease from developing. The appointment usually takes about 45 to 60 minutes and leaves your teeth feeling smooth and refreshed.",
  },
};

export function getProcedureImage(key: string): ProcedureImage | null {
  return procedureImages[key as ProcedureKey] ?? null;
}
