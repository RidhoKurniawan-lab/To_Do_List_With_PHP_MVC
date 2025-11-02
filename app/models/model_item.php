<?php
class Model_item {
    private $db;
    public function __construct() {
        $this->db = new Database;
    }

    public function get_items() {
        $this->db->query("SELECT * FROM items ORDER BY create_at DESC");
        return $this->db->resultSet();
    }

    public function insert_item($judul, $deskripsi, $level) {
        $this->db->query("INSERT INTO items (judul, deskripsi, level) VALUES (:judul, :deskripsi, :level)");
        $this->db->bind(":judul", $judul);
        $this->db->bind(":deskripsi", $deskripsi);
        $this->db->bind(":level", $level);
        return $this->db->execute();
    }

    public function update_item($id, $is_done, $done_at) {
        $this->db->query("UPDATE items SET is_done = :is_done, done_at = :done_at WHERE id = :id");
        $this->db->bind(":is_done", $is_done);
        $this->db->bind(":done_at", $done_at);
        $this->db->bind(":id", $id);
        return $this->db->execute();
    }

    public function delete_item($is_done, $hour) {
        $this->db->query("DELETE FROM items WHERE is_done = :is_done AND done_at IS NOT NULL AND TIMESTAMPDIFF(HOUR , done_at, NOW()) >= :hour");
        $this->db->bind("is_done", $is_done);
        $this->db->bind("hour", $hour);   
        $this->db->execute();  
        return $this->db->rowCount();
    }
}