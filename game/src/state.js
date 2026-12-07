import { CONFIG } from './config.js';

class GameState {
  constructor() {
    this.scene = CONFIG.SCENES.GATE;
    this.inventory = [];
    this.litLanterns = 0; // 0 to 3
    this.hasTeh = false;
    this.hasKunci = false;
    this.hasMinyak = false;
    this.pondokUnlocked = false;
    this.buMelatiHelped = false;
    this.tukangKunciHappy = false;
    this.gameEnded = false;
    this.dialogue = "Senja mulai turun di Pasar Malam. Aku harus menyalakan 3 lentera utama sebelum gerbang dibuka.";
    this.objective = "Tujuan: Cari cara menyalakan 3 lentera.";
    this.selectedItem = null;
    this.choices = [
      { text: "Tanyakan Bu Melati tentang lentera.", response: "Rani: 'Mungkin Bu Melati di warung tahu di mana aku bisa mendapatkan minyak lentera.'" },
      { text: "Periksa lentera gerbang dulu.", response: "Rani: 'Lentera utama ini padam. Aku harus menyalakannya nanti.'" }
    ];
  }

  applyShot(shotName) {
    if (shotName === 'cover') {
      this.scene = CONFIG.SCENES.GATE;
      this.inventory = ['teh', 'kunci'];
      this.litLanterns = 1;
      this.dialogue = "Rani: Waktu senja sangat indah, tapi lentera harus segera dinyalakan.";
      this.objective = "Tujuan: Nyalakan 3 lentera utama di gerbang.";
      this.choices = [
        { text: "Tanyakan Bu Melati tentang lentera.", response: "Rani: 'Mungkin Bu Melati di warung tahu di mana aku bisa mendapatkan minyak lentera.'" },
        { text: "Periksa lentera gerbang dulu.", response: "Rani: 'Lentera utama ini padam. Aku harus menyalakannya nanti.'" }
      ];
    } else if (shotName === 'play') {
      this.scene = CONFIG.SCENES.PONDOK;
      this.inventory = ['minyak'];
      this.litLanterns = 2;
      this.dialogue = "Rani: Dua lentera menyala. Satu lagi di menara atas!";
      this.objective = "Tujuan: Pergi ke Menara Lentera untuk lentera terakhir.";
      this.choices = [
        { text: "Beri teh hangat ke Tukang Kunci.", response: "Tukang Kunci: 'Ah, teh hangat yang nikmat! Terima kasih sudah mengantarkannya, Rani.'" },
        { text: "Tanyakan kunci kuningan itu.", response: "Tukang Kunci: 'Kunci kuningan itu kubuat khusus untuk membuka pintu pondok.'" }
      ];
    } else if (shotName === 'npc') {
      this.scene = CONFIG.SCENES.WARUNG;
      this.inventory = ['teh'];
      this.buMelatiHelped = true;
      this.dialogue = "Bu Melati: Terima kasih sudah merapikan meja warungku, Rani. Ini teh hangat untukmu.";
      this.objective = "Tujuan: Berikan teh hangat ke Tukang Kunci.";
      this.choices = [
        { text: "Terima kasih, Bu. Tehnya hangat sekali.", response: "Bu Melati: 'Syukurlah kalau kamu suka, Rani. Hati-hati di jalan.'" },
        { text: "Tukang kunci menunggu teh ini.", response: "Bu Melati: 'Antarkan segera ke pondoknya di sebelah kanan ya.'" }
      ];
    } else if (shotName === 'end') {
      this.scene = CONFIG.SCENES.TOWER;
      this.inventory = [];
      this.litLanterns = 3;
      this.gameEnded = true;
      this.dialogue = "Gerbang Pasar Malam terbuka! Cahaya gemilang menyambut malam yang meriah.";
      this.objective = "Selesai: Pasar Malam resmi dibuka!";
      this.choices = null;
    }
  }
}

export const state = new GameState();
