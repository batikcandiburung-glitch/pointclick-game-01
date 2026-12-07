import { CONFIG } from './config.js';
import { state } from './state.js';
import { getDialogueForAction } from './dialogue.js';

export const hotSpots = {
  [CONFIG.SCENES.GATE]: [
    { id: 'to_warung', x: 80, y: 300, w: 160, h: 260, label: 'Ke Warung Teh Bu Melati', action: () => {
      state.scene = CONFIG.SCENES.WARUNG;
      state.choices = [
        { text: "Terima kasih, Bu. Tehnya hangat sekali.", response: "Bu Melati: 'Syukurlah kalau kamu suka, Rani. Hati-hati di jalan.'" },
        { text: "Tukang kunci menunggu teh ini.", response: "Bu Melati: 'Antarkan segera ke pondoknya di sebelah kanan ya.'" }
      ];
      updateDialogue();
    } },
    { id: 'to_pondok', x: 1040, y: 300, w: 160, h: 260, label: state.pondokUnlocked ? 'Masuk Pondok Tukang Kunci' : 'Pondok (Terkunci)', action: () => {
      if (state.pondokUnlocked) {
        state.scene = CONFIG.SCENES.PONDOK;
        state.choices = [
          { text: "Beri teh hangat ke Tukang Kunci.", response: "Tukang Kunci: 'Ah, teh hangat yang nikmat! Terima kasih sudah mengantarkannya, Rani.'" },
          { text: "Tanyakan kunci kuningan itu.", response: "Tukang Kunci: 'Kunci kuningan itu kubuat khusus untuk membuka pintu pondok.'" }
        ];
        updateDialogue();
      } else {
        setDialogue("Pondok ini terkunci rapat. Butuh Kunci Kuningan.");
      }
    }},
    { id: 'to_tower', x: 560, y: 150, w: 160, h: 180, label: 'Menara Lentera', action: () => {
      state.scene = CONFIG.SCENES.TOWER;
      state.choices = null;
      updateDialogue();
    } },
    { id: 'lantern_gate', x: 590, y: 360, w: 100, h: 120, label: 'Lentera Gerbang', action: () => {
      if (state.litLanterns < 3 && state.hasMinyak) {
        state.litLanterns++;
        state.hasMinyak = false;
        setDialogue("Lentera gerbang berhasil dinyalakan dengan minyak!");
        checkWin();
      } else if (state.litLanterns >= 1) {
        setDialogue("Lentera ini sudah menyala.");
      } else {
        setDialogue("Lentera butuh Minyak Lentera untuk dinyalakan.");
      }
    }}
  ],
  [CONFIG.SCENES.WARUNG]: [
    { id: 'back_gate', x: 50, y: 600, w: 200, h: 80, label: 'Kembali ke Gerbang', action: () => {
      state.scene = CONFIG.SCENES.GATE;
      state.choices = [
        { text: "Tanyakan Bu Melati tentang lentera.", response: "Rani: 'Mungkin Bu Melati di warung tahu di mana aku bisa mendapatkan minyak lentera.'" },
        { text: "Periksa lentera gerbang dulu.", response: "Rani: 'Lentera utama ini padam. Aku harus menyalakannya nanti.'" }
      ];
      updateDialogue();
    } },
    { id: 'bu_melati', x: 600, y: 250, w: 180, h: 300, label: 'Bu Melati (Warung Teh)', action: () => {
      if (!state.buMelatiHelped) {
        state.buMelatiHelped = true;
        state.hasTeh = true;
        state.inventory.push('teh');
        setDialogue("Bu Melati: 'Tolong rapikan meja sebentar, Nak Rani.' (Mendapat Teh Hangat!)");
      } else {
        setDialogue("Bu Melati: 'Semoga teh hangatnya membantu perjalananmu menyalakan lentera, Rani.'");
      }
    }}
  ],
  [CONFIG.SCENES.PONDOK]: [
    { id: 'back_gate', x: 50, y: 600, w: 200, h: 80, label: 'Kembali ke Gerbang', action: () => {
      state.scene = CONFIG.SCENES.GATE;
      state.choices = [
        { text: "Tanyakan Bu Melati tentang lentera.", response: "Rani: 'Mungkin Bu Melati di warung tahu di mana aku bisa mendapatkan minyak lentera.'" },
        { text: "Periksa lentera gerbang dulu.", response: "Rani: 'Lentera utama ini padam. Aku harus menyalakannya nanti.'" }
      ];
      updateDialogue();
    } },
    { id: 'tukang_kunci', x: 580, y: 240, w: 160, h: 320, label: 'Tukang Kunci', action: () => {
      if (state.selectedItem === 'teh' && !state.tukangKunciHappy) {
        state.tukangKunciHappy = true;
        state.hasKunci = true;
        state.inventory.push('kunci');
        state.inventory = state.inventory.filter(i => i !== 'teh');
        state.selectedItem = null;
        setDialogue("Tukang Kunci: 'Ah, teh hangat yang nikmat! Sebagai balasan, ambillah Kunci Kuningan ini.'");
      } else if (state.tukangKunciHappy && !state.hasMinyak) {
        state.hasMinyak = true;
        state.inventory.push('minyak');
        setDialogue("Tukang Kunci: 'Dan ini sebotol Minyak Lentera khusus untukmu.'");
      } else {
        setDialogue("Tukang Kunci menggigil kedinginan: 'Brrr... tenggorokanku kering. Butuh sesuatu yang hangat.'");
      }
    }}
  ],
  [CONFIG.SCENES.TOWER]: [
    { id: 'back_gate', x: 50, y: 600, w: 200, h: 80, label: 'Kembali ke Gerbang', action: () => {
      state.scene = CONFIG.SCENES.GATE;
      state.choices = [
        { text: "Tanyakan Bu Melati tentang lentera.", response: "Rani: 'Mungkin Bu Melati di warung tahu di mana aku bisa mendapatkan minyak lentera.'" },
        { text: "Periksa lentera gerbang dulu.", response: "Rani: 'Lentera utama ini padam. Aku harus menyalakannya nanti.'" }
      ];
      updateDialogue();
    } },
    { id: 'tower_lantern', x: 580, y: 200, w: 120, h: 180, label: 'Lentera Menara', action: () => {
      if (state.litLanterns < 3 && state.hasMinyak) {
        state.litLanterns = 3;
        state.hasMinyak = false;
        setDialogue("Lentera menara menyala terang benderang!");
        checkWin();
      } else if (state.litLanterns === 3) {
        setDialogue("Semua lentera telah menyala sempurna!");
      } else {
        setDialogue("Lentera menara ini butuh minyak.");
      }
    }}
  ]
};

export function handleItemUseOnHotspot(item, hotspot) {
  if (item === 'kunci' && hotspot.id === 'to_pondok' && !state.pondokUnlocked) {
    state.pondokUnlocked = true;
    state.inventory = state.inventory.filter(i => i !== 'kunci');
    state.selectedItem = null;
    setDialogue("Kunci Kuningan berhasil membuka Pondok Tukang Kunci!");
  } else if (item === 'teh' && hotspot.id === 'tukang_kunci') {
    hotspot.action();
  } else {
    setDialogue("Benda itu tidak bisa digunakan di sini.");
  }
}

function setDialogue(text) {
  state.dialogue = text;
}

function updateDialogue() {
  state.dialogue = getDialogueForAction(state.scene);
}

function checkWin() {
  if (state.litLanterns >= 3) {
    state.gameEnded = true;
    state.dialogue = "Luar biasa! Ketiga lentera menyala. Gerbang Pasar Malam terbuka lebar menyambut warga!";
    state.objective = "Selesai: Pasar Malam Berjaya!";
  }
}
