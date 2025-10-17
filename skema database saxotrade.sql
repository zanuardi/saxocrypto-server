-- stegomendb.bank_account definition

CREATE TABLE `bank_account` (
  `bank_id` varchar(255) NOT NULL,
  `bank_name` varchar(255) NOT NULL,
  `account_number` varchar(255) NOT NULL,
  `created_date` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `created_by` varchar(255) NOT NULL,
  `modified_date` timestamp NOT NULL ,
  `modified_by` varchar(255) NOT NULL,
  `is_active` int(11) NOT NULL DEFAULT '1',
  PRIMARY KEY (`bank_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;


-- stegomendb.bank_account_user definition

CREATE TABLE `bank_account_user` (
  `user_bank_account_id` varchar(255) NOT NULL,
  `bank_name` varchar(255) DEFAULT NULL,
  `user_id` int(11) NOT NULL,
  `account_number` varchar(255) DEFAULT NULL,
  `holder_name` varchar(50) DEFAULT NULL,
  `created_date` datetime DEFAULT NULL,
  `created_by` varchar(255) DEFAULT NULL,
  `modified_date` datetime DEFAULT NULL,
  `modified_by` varchar(255) DEFAULT NULL,
  `is_active` int(11) NOT NULL DEFAULT '1',
  PRIMARY KEY (`user_bank_account_id`),
  UNIQUE KEY `account_number` (`account_number`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8


-- stegomendb.crypto_wallet definition

CREATE TABLE `crypto_wallet` (
  `crypto_wallet_id` varchar(255) NOT NULL,
  `user_id` varchar(255) DEFAULT NULL COMMENT 'ID pengguna yang memiliki dompet kripto ini',
  `coin_id` varchar(255) NOT NULL,
  `coin_code` varchar(255) DEFAULT NULL COMMENT 'Jenis koin yang disimpan dalam dompet ini (misalnya BTC, ETH)',
  `balance` decimal(65,0) DEFAULT NULL,
  `created_date` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `created_by` varchar(255) NOT NULL,
  `modified_date` timestamp NOT NULL ,
  `modified_by` varchar(255) NOT NULL,
  PRIMARY KEY (`crypto_wallet_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;


-- stegomendb.crypto_wallet_transaction definition

CREATE TABLE `crypto_wallet_transaction` (
  `crypto_wallet_id` varchar(255) NOT NULL COMMENT 'ID dompet kripto yang terkait dengan transaksi ini',
  `trading_id` varchar(255) DEFAULT NULL COMMENT 'Nomor transaksi unik untuk setiap aktivitas crypto',
  `user_id` varchar(255) NOT NULL COMMENT 'ID pengguna yang memiliki transaksi crypto ini',
  `coin_amount` decimal(65,2) DEFAULT NULL COMMENT 'Jumlah koin yang diproses dalam transaksi ini',
  `fiat_amount_received` decimal(65,2) DEFAULT NULL,
  `transaction_order` int(11) NOT NULL,
  `wallet_cashflow` varchar(10) NOT NULL,
  `admin_notes` varchar(100) DEFAULT NULL,
  `created_date` datetime DEFAULT NULL,
  `created_by` varchar(255) DEFAULT NULL,
  `modified_date` datetime DEFAULT NULL,
  `modified_by` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`crypto_wallet_id`,`transaction_order`, `user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8


-- stegomendb.cryptocurrency_type definition

CREATE TABLE `cryptocurrency_type` (
  `coin_id` varchar(255) NOT NULL,
  `coin_code` varchar(255) NOT NULL,
  `coin_name` varchar(255) DEFAULT NULL,
  `current_usd_rate` decimal(65,2) DEFAULT NULL,
  `current_idr_rate` decimal(65,2) DEFAULT NULL,
  `created_date` datetime DEFAULT NULL,
  `created_by` varchar(255) DEFAULT NULL,
  `modified_date` datetime DEFAULT NULL,
  `modified_by` varchar(255) DEFAULT NULL,
  `coinmarketcap_rawdata` text NOT NULL,
  PRIMARY KEY (`coin_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;


-- stegomendb.deposit_request definition

CREATE TABLE `deposit_request` (
  `deposit_id` varchar(255) NOT NULL,
  `user_id` varchar(255) DEFAULT NULL COMMENT 'ID pengguna yang membuat permintaan deposit',
  `requested_amount` decimal(10,2) DEFAULT NULL COMMENT 'Jumlah fiat yang ingin didepositkan oleh pengguna',
  `status` varchar(50) DEFAULT NULL COMMENT 'Status permintaan deposit seperti pending, approved, atau rejected',
  `admin_notes` text COMMENT 'Catatan dari admin mengenai persetujuan atau penolakan deposit',
  `bank_id` varchar(50) not null COMMENT 'Akun bank tujuan untuk transfer deposit',
  `user_transfer_transcript` varchar(255) DEFAULT NULL COMMENT 'Bukti transfer bank yang diunggah oleh pengguna',
  `admin_approval_timestamp` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT 'Waktu ketika admin menyetujui permintaan deposit',
  `created_date` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `created_by` varchar(255) DEFAULT NULL,
  `modified_date` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `modified_by` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`deposit_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;


-- stegomendb.fiat_type definition

CREATE TABLE `fiat_type` (
  `fiat_code` varchar(255) NOT NULL,
  `currency_code` varchar(255) DEFAULT NULL,
  `fiat_name` varchar(255) DEFAULT NULL,
  `created_date` datetime DEFAULT NULL,
  `created_by` varchar(255) DEFAULT NULL,
  `modified_date` datetime DEFAULT NULL,
  `modified_by` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`fiat_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;


-- stegomendb.msuser definition

CREATE TABLE `msuser` (
  `user_id` varchar(50) NOT NULL,
  `user_id_line_profile` varchar(150) NOT NULL,
  `nama_user` varchar(100) DEFAULT NULL,
  PRIMARY KEY (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;


-- stegomendb.phone_prefixes definition

CREATE TABLE `phone_prefixes` (
  `id` varchar(4) NOT NULL,
  `country` varchar(50) DEFAULT NULL,
  `country_code` varchar(2) DEFAULT NULL,
  `prefix` varchar(5) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;


-- stegomendb.registration_temp definition

CREATE TABLE `registration_temp` (
  `phone_no_reg` varchar(30) NOT NULL,
  `registration_code_temp` varchar(255) DEFAULT NULL,
  `created_date` datetime DEFAULT NULL,
  `created_by` varchar(255) DEFAULT NULL,
  `modified_date` datetime DEFAULT NULL,
  `modified_by` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`phone_no_reg`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;


-- stegomendb.roles definition

CREATE TABLE `roles` (
  `role_id` int(11) NOT NULL,
  `role_name` varchar(255) DEFAULT NULL COMMENT 'Nama peran pengguna seperti admin, super_admin, atau anggota',
  PRIMARY KEY (`role_id`)
) ENGINE=InnoDB AUTO_INCREMENT=778 DEFAULT CHARSET=utf8;


-- stegomendb.`session` definition

CREATE TABLE `session` (
  `session_id` varchar(255) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `created_date` varchar(255) DEFAULT NULL,
  `created_by` varchar(255) DEFAULT NULL,
  `modified_date` varchar(255) DEFAULT NULL,
  `modified_by` varchar(255) DEFAULT NULL,
  `ip_address` varchar(255) DEFAULT NULL,
  `start_active_time` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`session_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;


-- stegomendb.trading_transaction definition

CREATE TABLE `trading_transaction` (
  `trading_id` varchar(255) NOT NULL,
  `user_id` varchar(255) DEFAULT NULL COMMENT 'ID pengguna yang memiliki transaksi crypto ini',
  `coin_id` varchar(255) NOT NULL,
  `coin_amount` decimal(65,0) DEFAULT NULL,
  `fiat_amount_converted` decimal(65,0) DEFAULT NULL,
  `type` varchar(6) NOT NULL,
  `created_date` datetime DEFAULT NULL,
  `created_by` varchar(255) DEFAULT NULL,
  `modified_date` datetime DEFAULT NULL,
  `modified_by` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`trading_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;


-- stegomendb.transactions definition

CREATE TABLE `transactions` (
  `transaction_id` varchar(255) NOT NULL,
  `userId` int(11) DEFAULT NULL,
  `transactionType` varchar(255) NOT NULL,
  `fiatAmount` decimal(65,2) NOT NULL,
  `coinType` varchar(255) DEFAULT NULL,
  `coinAmountConverted` decimal(65,2) DEFAULT NULL,
  `status` varchar(255) NOT NULL,
  `adminNotes` text,
  `handledBy` varchar(255) DEFAULT NULL,
  `created_date` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `created_by` varchar(255) DEFAULT NULL,
  `modified_date` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `modified_by` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;


-- stegomendb.`user` definition

CREATE TABLE `user` (
  `user_id` int(11) NOT NULL AUTO_INCREMENT,
  `user_number` varchar(255) DEFAULT NULL,
  `full_name` varchar(255) DEFAULT NULL,
  `phone_number` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `role_id` int(11) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `key_code` varchar(255) DEFAULT NULL,
  `registered_code` varchar(255) DEFAULT NULL,
  `is_active` tinyint(4) DEFAULT NULL,
  `handled_by` varchar(255) DEFAULT NULL,
  `admin_notes` text,
  `created_date` datetime DEFAULT NULL,
  `created_by` varchar(255) DEFAULT NULL,
  `modified_date` datetime DEFAULT NULL,
  `modified_by` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=2147483647 DEFAULT CHARSET=utf8;


-- stegomendb.user_fiat_wallet_detail definition

CREATE TABLE `user_fiat_wallet_detail` (
  `fiat_wallet_id` varchar(255) NOT NULL,
  `nominal_amount` decimal(65,2) DEFAULT NULL,
  `transaction_order` int(11) NOT NULL,
  `nominal_flow` varchar(255) NOT NULL,
  `created_date` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `created_by` varchar(255) NOT NULL,
  `modified_date` timestamp NOT NULL ,
  `modified_by` varchar(255) NOT NULL,
  `transaction_number` varchar(255) NOT NULL,
  `remark` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`fiat_wallet_id`,`transaction_order`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;


-- stegomendb.userfiatwalletbackup definition

CREATE TABLE `userfiatwalletbackup` (
  `fiat_wallet_id` varchar(255) NOT NULL,
  `nominal_amount` decimal(10,2) NOT NULL,
  `transaction_order` int(11) NOT NULL,
  `nominal_flow` varchar(255) NOT NULL,
  `created_date` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `created_by` varchar(255) NOT NULL,
  `modified_date` timestamp NOT NULL ,
  `modified_by` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;


-- stegomendb.withdraw_request definition

CREATE TABLE `withdraw_request` (
  `withdraw_id` varchar(255) NOT NULL,
  `user_id` int(11) NOT NULL,
  `fiat_amount_at_request` decimal(65,2) NOT NULL,
  `status` int(11) NOT NULL,
  `admin_notes` text,
  `admin_transfer_timestamp` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `user_bank_account_id` varchar(255) NOT NULL,
  `created_date` timestamp NOT NULL ,
  `created_by` varchar(255) NOT NULL,
  `modified_date` timestamp NOT NULL ,
  `modified_by` varchar(255) NOT NULL,
  PRIMARY KEY (`withdraw_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;


-- stegomendb.withdraw_requests definition

CREATE TABLE `withdraw_requests` (
  `withdraw_id` int(11) NOT NULL AUTO_INCREMENT,
  `user_id` varchar(255) DEFAULT NULL COMMENT 'ID pengguna yang membuat permintaan penarikan',
  `coin_type` varchar(50) DEFAULT NULL COMMENT 'Jenis koin yang ingin ditarik oleh pengguna (misalnya BTC)',
  `requested_coin_amount` decimal(10,2) DEFAULT NULL COMMENT 'Jumlah koin yang ingin ditarik oleh pengguna',
  `fiat_amount_at_request` decimal(10,2) DEFAULT NULL COMMENT 'Jumlah fiat yang setara dengan koin yang ditarik pada waktu permintaan',
  `status` varchar(50) DEFAULT NULL COMMENT 'Status permintaan penarikan seperti pending, approved, atau rejected',
  `admin_notes` text COMMENT 'Catatan dari admin mengenai persetujuan atau penolakan penarikan',
  `admin_transfer_timestamp` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT 'Waktu ketika admin melakukan transfer penarikan',
  `user_bank_account_id` int(11) DEFAULT NULL COMMENT 'Rekening bank pengguna yang menerima penarikan',
  `created_date` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `created_by` varchar(255) DEFAULT NULL,
  `modified_date` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `modified_by` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`withdraw_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;


-- stegomendb.your_table_name definition

CREATE TABLE `your_table_name` (
  `fiat_code` varchar(255) NOT NULL,
  `currency_code` varchar(255) DEFAULT NULL,
  `fiat_name` varchar(255) DEFAULT NULL,
  `created_date` datetime DEFAULT NULL,
  `created_by` varchar(255) DEFAULT NULL,
  `modified_date` datetime DEFAULT NULL,
  `modified_by` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`fiat_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;


-- stegomendb.mspesan definition

CREATE TABLE `mspesan` (
  `id_pesan` int(11) NOT NULL AUTO_INCREMENT,
  `indeks_bitpixel_perkarakter` varchar(2000) NOT NULL,
  `user_id_line_profile_penerima` varchar(150) NOT NULL,
  `status` varchar(10) NOT NULL,
  PRIMARY KEY (`id_pesan`),
  KEY `user_id_line_profile_penerima` (`user_id_line_profile_penerima`),
  CONSTRAINT `mspesan_ibfk_1` FOREIGN KEY (`user_id_line_profile_penerima`) REFERENCES `msuser` (`user_id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=29 DEFAULT CHARSET=utf8;


-- stegomendb.user_fiat_wallet definition

CREATE TABLE `user_fiat_wallet` (
  `fiat_wallet_id` varchar(255) NOT NULL,
  `user_id` int(11) DEFAULT NULL COMMENT 'ID pengguna yang memiliki dompet saldo fiat ini',
  `balance` decimal(65,0) DEFAULT NULL,
  `created_date` datetime DEFAULT NULL,
  `created_by` varchar(255) DEFAULT NULL,
  `modified_date` datetime DEFAULT NULL,
  `modified_by` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`fiat_wallet_id`),
  KEY `user_id` (`user_id`),
  CONSTRAINT `user_fiat_wallet_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `user` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;


CREATE TABLE `master_bank` (
  `bank_id` varchar(255) NOT NULL,
  `bank_code` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `type` varchar(255) NOT NULL,
  `created_date` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `created_by` varchar(255) NOT NULL,
  `modified_date` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `modified_by` varchar(255) NOT NULL,
  PRIMARY KEY (`bank_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8