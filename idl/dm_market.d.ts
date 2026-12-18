/**
 * Program IDL in camelCase format in order to be used in JS/TS.
 *
 * Note that this is only a type helper and is not the actual IDL. The original
 * IDL can be found at `target/idl/dm_market.json`.
 */
export type DmMarket = {
    "address": "2JFCqpNb6Ng2Uj2gHQmdHyajSAJd5zRTRkHrgcc6b4C2";
    "metadata": {
        "name": "dmMarket";
        "version": "0.1.0";
        "spec": "0.1.0";
        "description": "DualMint marketplace for fractional machine NFTs";
    };
    "instructions": [
        {
            "name": "acceptAdmin";
            "discriminator": [
                112,
                42,
                45,
                90,
                116,
                181,
                13,
                170
            ];
            "accounts": [
                {
                    "name": "pendingAdmin";
                    "signer": true;
                },
                {
                    "name": "config";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    99,
                                    111,
                                    110,
                                    102,
                                    105,
                                    103
                                ];
                            }
                        ];
                    };
                }
            ];
            "args": [];
        },
        {
            "name": "acceptProceedsRecipient";
            "docs": [
                "The pool's proceeds recipient signs once to accept the role. Proceeds",
                "cannot be released before (audit 2026-11, P-L3)."
            ];
            "discriminator": [
                54,
                12,
                154,
                242,
                209,
                78,
                64,
                157
            ];
            "accounts": [
                {
                    "name": "proceedsRecipient";
                    "signer": true;
                    "relations": [
                        "pool"
                    ];
                },
                {
                    "name": "pool";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    111,
                                    108
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool.poolId";
                                "account": "pool";
                            }
                        ];
                    };
                }
            ];
            "args": [];
        },
        {
            "name": "addPaymentMint";
            "discriminator": [
                122,
                149,
                9,
                186,
                21,
                201,
                60,
                241
            ];
            "accounts": [
                {
                    "name": "admin";
                    "writable": true;
                    "signer": true;
                    "relations": [
                        "config"
                    ];
                },
                {
                    "name": "config";
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    99,
                                    111,
                                    110,
                                    102,
                                    105,
                                    103
                                ];
                            }
                        ];
                    };
                },
                {
                    "name": "mint";
                    "docs": [
                        "Legacy SPL Token or Token-2022 mint. Extensions are screened in the handler."
                    ];
                },
                {
                    "name": "paymentMint";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    97,
                                    121,
                                    109,
                                    101,
                                    110,
                                    116,
                                    95,
                                    109,
                                    105,
                                    110,
                                    116
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "mint";
                            }
                        ];
                    };
                },
                {
                    "name": "systemProgram";
                    "address": "11111111111111111111111111111111";
                }
            ];
            "args": [
                {
                    "name": "minOrderNotional";
                    "type": "u64";
                }
            ];
        },
        {
            "name": "allowOffcurveOwner";
            "discriminator": [
                172,
                158,
                106,
                19,
                227,
                208,
                84,
                183
            ];
            "accounts": [
                {
                    "name": "admin";
                    "writable": true;
                    "signer": true;
                    "relations": [
                        "config"
                    ];
                },
                {
                    "name": "config";
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    99,
                                    111,
                                    110,
                                    102,
                                    105,
                                    103
                                ];
                            }
                        ];
                    };
                },
                {
                    "name": "ownerAllowlist";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    111,
                                    119,
                                    110,
                                    101,
                                    114,
                                    95,
                                    97,
                                    108,
                                    108,
                                    111,
                                    119
                                ];
                            },
                            {
                                "kind": "arg";
                                "path": "owner";
                            }
                        ];
                    };
                },
                {
                    "name": "systemProgram";
                    "address": "11111111111111111111111111111111";
                }
            ];
            "args": [
                {
                    "name": "owner";
                    "type": "pubkey";
                }
            ];
        },
        {
            "name": "amendProvenance";
            "docs": [
                "Admin issues a new certificate version; earlier versions stay on chain."
            ];
            "discriminator": [
                230,
                0,
                230,
                105,
                54,
                154,
                2,
                20
            ];
            "accounts": [
                {
                    "name": "admin";
                    "writable": true;
                    "signer": true;
                    "relations": [
                        "config"
                    ];
                },
                {
                    "name": "config";
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    99,
                                    111,
                                    110,
                                    102,
                                    105,
                                    103
                                ];
                            }
                        ];
                    };
                },
                {
                    "name": "pool";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    111,
                                    108
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool.poolId";
                                "account": "pool";
                            }
                        ];
                    };
                },
                {
                    "name": "provenanceRecord";
                    "writable": true;
                },
                {
                    "name": "systemProgram";
                    "address": "11111111111111111111111111111111";
                }
            ];
            "args": [
                {
                    "name": "args";
                    "type": {
                        "defined": {
                            "name": "provenanceArgs";
                        };
                    };
                }
            ];
        },
        {
            "name": "buyPrimary";
            "discriminator": [
                89,
                86,
                227,
                49,
                41,
                118,
                66,
                248
            ];
            "accounts": [
                {
                    "name": "buyer";
                    "signer": true;
                },
                {
                    "name": "payer";
                    "docs": [
                        "Pays account rent and may be the transaction's fee payer. It can be",
                        "the user or a sponsor such as DualMint; it gets no rights over the",
                        "user's units or money. DESIGN 6.8."
                    ];
                    "writable": true;
                    "signer": true;
                },
                {
                    "name": "config";
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    99,
                                    111,
                                    110,
                                    102,
                                    105,
                                    103
                                ];
                            }
                        ];
                    };
                },
                {
                    "name": "pool";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    111,
                                    108
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool.poolId";
                                "account": "pool";
                            }
                        ];
                    };
                    "relations": [
                        "phase"
                    ];
                },
                {
                    "name": "phase";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    104,
                                    97,
                                    115,
                                    101
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool";
                            },
                            {
                                "kind": "account";
                                "path": "phase.index";
                                "account": "salePhase";
                            }
                        ];
                    };
                },
                {
                    "name": "receipt";
                    "docs": [
                        "Tracks this wallet's purchases in this phase. Only ever incremented and",
                        "never closed, so `init_if_needed` cannot be abused to reset it."
                    ];
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    114,
                                    101,
                                    99,
                                    101,
                                    105,
                                    112,
                                    116
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "phase";
                            },
                            {
                                "kind": "account";
                                "path": "buyer";
                            }
                        ];
                    };
                },
                {
                    "name": "issuerPosition";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    115,
                                    105,
                                    116,
                                    105,
                                    111,
                                    110
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool";
                            },
                            {
                                "kind": "account";
                                "path": "pool.issuer";
                                "account": "pool";
                            }
                        ];
                    };
                },
                {
                    "name": "buyerPosition";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    115,
                                    105,
                                    116,
                                    105,
                                    111,
                                    110
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool";
                            },
                            {
                                "kind": "account";
                                "path": "buyer";
                            }
                        ];
                    };
                },
                {
                    "name": "kycRecord";
                    "docs": [
                        "Required when the pool has KYC switched on."
                    ];
                    "optional": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    107,
                                    121,
                                    99
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "buyer";
                            }
                        ];
                    };
                },
                {
                    "name": "unitMint";
                    "relations": [
                        "pool"
                    ];
                },
                {
                    "name": "unitVault";
                    "docs": [
                        "through `utils::token`."
                    ];
                    "writable": true;
                    "relations": [
                        "pool"
                    ];
                },
                {
                    "name": "buyerUnitAccount";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "account";
                                "path": "buyer";
                            },
                            {
                                "kind": "account";
                                "path": "unitTokenProgram";
                            },
                            {
                                "kind": "account";
                                "path": "unitMint";
                            }
                        ];
                        "program": {
                            "kind": "const";
                            "value": [
                                140,
                                151,
                                37,
                                143,
                                78,
                                36,
                                137,
                                241,
                                187,
                                61,
                                16,
                                41,
                                20,
                                142,
                                13,
                                131,
                                11,
                                90,
                                19,
                                153,
                                218,
                                255,
                                16,
                                132,
                                4,
                                142,
                                123,
                                216,
                                219,
                                233,
                                248,
                                89
                            ];
                        };
                    };
                },
                {
                    "name": "paymentMint";
                    "relations": [
                        "pool"
                    ];
                },
                {
                    "name": "buyerPaymentAccount";
                    "writable": true;
                },
                {
                    "name": "saleVault";
                    "docs": [
                        "Holds the payment until the pool is funded (then released) or fails",
                        "(then refunded). DESIGN 6.3a."
                    ];
                    "writable": true;
                    "relations": [
                        "pool"
                    ];
                },
                {
                    "name": "unitTokenProgram";
                    "address": "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb";
                },
                {
                    "name": "paymentTokenProgram";
                },
                {
                    "name": "associatedTokenProgram";
                    "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL";
                },
                {
                    "name": "systemProgram";
                    "address": "11111111111111111111111111111111";
                }
            ];
            "args": [
                {
                    "name": "args";
                    "type": {
                        "defined": {
                            "name": "buyPrimaryArgs";
                        };
                    };
                }
            ];
        },
        {
            "name": "cancelBid";
            "docs": [
                "Maker cancels a buy order, or anyone cancels it once expired."
            ];
            "discriminator": [
                40,
                243,
                190,
                217,
                208,
                253,
                86,
                206
            ];
            "accounts": [
                {
                    "name": "caller";
                    "docs": [
                        "The maker, or anyone once the order has expired."
                    ];
                    "signer": true;
                },
                {
                    "name": "payer";
                    "docs": [
                        "Pays for the maker's payment account if it has to be created. The",
                        "caller or a sponsor."
                    ];
                    "writable": true;
                    "signer": true;
                },
                {
                    "name": "maker";
                    "relations": [
                        "order"
                    ];
                },
                {
                    "name": "rentPayer";
                    "writable": true;
                },
                {
                    "name": "pool";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    111,
                                    108
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool.poolId";
                                "account": "pool";
                            }
                        ];
                    };
                    "relations": [
                        "order"
                    ];
                },
                {
                    "name": "order";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    111,
                                    114,
                                    100,
                                    101,
                                    114
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool";
                            },
                            {
                                "kind": "account";
                                "path": "order.maker";
                                "account": "order";
                            },
                            {
                                "kind": "account";
                                "path": "order.orderId";
                                "account": "order";
                            }
                        ];
                    };
                },
                {
                    "name": "makerPosition";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    115,
                                    105,
                                    116,
                                    105,
                                    111,
                                    110
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool";
                            },
                            {
                                "kind": "account";
                                "path": "maker";
                            }
                        ];
                    };
                },
                {
                    "name": "paymentMint";
                    "relations": [
                        "pool"
                    ];
                },
                {
                    "name": "bidVault";
                    "writable": true;
                    "relations": [
                        "pool"
                    ];
                },
                {
                    "name": "makerPaymentAccount";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "account";
                                "path": "maker";
                            },
                            {
                                "kind": "account";
                                "path": "paymentTokenProgram";
                            },
                            {
                                "kind": "account";
                                "path": "paymentMint";
                            }
                        ];
                        "program": {
                            "kind": "const";
                            "value": [
                                140,
                                151,
                                37,
                                143,
                                78,
                                36,
                                137,
                                241,
                                187,
                                61,
                                16,
                                41,
                                20,
                                142,
                                13,
                                131,
                                11,
                                90,
                                19,
                                153,
                                218,
                                255,
                                16,
                                132,
                                4,
                                142,
                                123,
                                216,
                                219,
                                233,
                                248,
                                89
                            ];
                        };
                    };
                },
                {
                    "name": "paymentTokenProgram";
                },
                {
                    "name": "associatedTokenProgram";
                    "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL";
                },
                {
                    "name": "systemProgram";
                    "address": "11111111111111111111111111111111";
                }
            ];
            "args": [];
        },
        {
            "name": "cancelListing";
            "docs": [
                "Maker cancels a sell order, or anyone cancels it once expired."
            ];
            "discriminator": [
                41,
                183,
                50,
                232,
                230,
                233,
                157,
                70
            ];
            "accounts": [
                {
                    "name": "caller";
                    "docs": [
                        "The maker, or anyone once the order has expired."
                    ];
                    "signer": true;
                },
                {
                    "name": "payer";
                    "docs": [
                        "Pays for the maker's unit account if it has to be re-created. The",
                        "caller or a sponsor."
                    ];
                    "writable": true;
                    "signer": true;
                },
                {
                    "name": "maker";
                    "relations": [
                        "order"
                    ];
                },
                {
                    "name": "rentPayer";
                    "writable": true;
                },
                {
                    "name": "pool";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    111,
                                    108
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool.poolId";
                                "account": "pool";
                            }
                        ];
                    };
                    "relations": [
                        "order"
                    ];
                },
                {
                    "name": "order";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    111,
                                    114,
                                    100,
                                    101,
                                    114
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool";
                            },
                            {
                                "kind": "account";
                                "path": "order.maker";
                                "account": "order";
                            },
                            {
                                "kind": "account";
                                "path": "order.orderId";
                                "account": "order";
                            }
                        ];
                    };
                },
                {
                    "name": "makerPosition";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    115,
                                    105,
                                    116,
                                    105,
                                    111,
                                    110
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool";
                            },
                            {
                                "kind": "account";
                                "path": "maker";
                            }
                        ];
                    };
                },
                {
                    "name": "unitMint";
                    "relations": [
                        "pool"
                    ];
                },
                {
                    "name": "unitVault";
                    "docs": [
                        "`utils::token`."
                    ];
                    "writable": true;
                    "relations": [
                        "pool"
                    ];
                },
                {
                    "name": "makerUnitAccount";
                    "docs": [
                        "A holder can close their unit account once it is empty, so it may need",
                        "to be created again here."
                    ];
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "account";
                                "path": "maker";
                            },
                            {
                                "kind": "account";
                                "path": "unitTokenProgram";
                            },
                            {
                                "kind": "account";
                                "path": "unitMint";
                            }
                        ];
                        "program": {
                            "kind": "const";
                            "value": [
                                140,
                                151,
                                37,
                                143,
                                78,
                                36,
                                137,
                                241,
                                187,
                                61,
                                16,
                                41,
                                20,
                                142,
                                13,
                                131,
                                11,
                                90,
                                19,
                                153,
                                218,
                                255,
                                16,
                                132,
                                4,
                                142,
                                123,
                                216,
                                219,
                                233,
                                248,
                                89
                            ];
                        };
                    };
                },
                {
                    "name": "unitTokenProgram";
                    "address": "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb";
                },
                {
                    "name": "associatedTokenProgram";
                    "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL";
                },
                {
                    "name": "systemProgram";
                    "address": "11111111111111111111111111111111";
                }
            ];
            "args": [];
        },
        {
            "name": "claim";
            "docs": [
                "The owner collects their own yield."
            ];
            "discriminator": [
                62,
                198,
                214,
                193,
                213,
                159,
                108,
                210
            ];
            "accounts": [
                {
                    "name": "payer";
                    "writable": true;
                    "signer": true;
                },
                {
                    "name": "owner";
                    "docs": [
                        "token account through their seeds."
                    ];
                },
                {
                    "name": "pool";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    111,
                                    108
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool.poolId";
                                "account": "pool";
                            }
                        ];
                    };
                },
                {
                    "name": "position";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    115,
                                    105,
                                    116,
                                    105,
                                    111,
                                    110
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool";
                            },
                            {
                                "kind": "account";
                                "path": "owner";
                            }
                        ];
                    };
                },
                {
                    "name": "paymentMint";
                    "relations": [
                        "pool"
                    ];
                },
                {
                    "name": "yieldVault";
                    "writable": true;
                    "relations": [
                        "pool"
                    ];
                },
                {
                    "name": "ownerPaymentAccount";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "account";
                                "path": "owner";
                            },
                            {
                                "kind": "account";
                                "path": "paymentTokenProgram";
                            },
                            {
                                "kind": "account";
                                "path": "paymentMint";
                            }
                        ];
                        "program": {
                            "kind": "const";
                            "value": [
                                140,
                                151,
                                37,
                                143,
                                78,
                                36,
                                137,
                                241,
                                187,
                                61,
                                16,
                                41,
                                20,
                                142,
                                13,
                                131,
                                11,
                                90,
                                19,
                                153,
                                218,
                                255,
                                16,
                                132,
                                4,
                                142,
                                123,
                                216,
                                219,
                                233,
                                248,
                                89
                            ];
                        };
                    };
                },
                {
                    "name": "paymentTokenProgram";
                },
                {
                    "name": "associatedTokenProgram";
                    "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL";
                },
                {
                    "name": "systemProgram";
                    "address": "11111111111111111111111111111111";
                }
            ];
            "args": [];
        },
        {
            "name": "claimFor";
            "docs": [
                "Anyone pays an owner's yield into that owner's own token account."
            ];
            "discriminator": [
                245,
                67,
                97,
                44,
                59,
                223,
                144,
                1
            ];
            "accounts": [
                {
                    "name": "payer";
                    "writable": true;
                    "signer": true;
                },
                {
                    "name": "owner";
                    "docs": [
                        "token account through their seeds."
                    ];
                },
                {
                    "name": "pool";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    111,
                                    108
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool.poolId";
                                "account": "pool";
                            }
                        ];
                    };
                },
                {
                    "name": "position";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    115,
                                    105,
                                    116,
                                    105,
                                    111,
                                    110
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool";
                            },
                            {
                                "kind": "account";
                                "path": "owner";
                            }
                        ];
                    };
                },
                {
                    "name": "paymentMint";
                    "relations": [
                        "pool"
                    ];
                },
                {
                    "name": "yieldVault";
                    "writable": true;
                    "relations": [
                        "pool"
                    ];
                },
                {
                    "name": "ownerPaymentAccount";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "account";
                                "path": "owner";
                            },
                            {
                                "kind": "account";
                                "path": "paymentTokenProgram";
                            },
                            {
                                "kind": "account";
                                "path": "paymentMint";
                            }
                        ];
                        "program": {
                            "kind": "const";
                            "value": [
                                140,
                                151,
                                37,
                                143,
                                78,
                                36,
                                137,
                                241,
                                187,
                                61,
                                16,
                                41,
                                20,
                                142,
                                13,
                                131,
                                11,
                                90,
                                19,
                                153,
                                218,
                                255,
                                16,
                                132,
                                4,
                                142,
                                123,
                                216,
                                219,
                                233,
                                248,
                                89
                            ];
                        };
                    };
                },
                {
                    "name": "paymentTokenProgram";
                },
                {
                    "name": "associatedTokenProgram";
                    "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL";
                },
                {
                    "name": "systemProgram";
                    "address": "11111111111111111111111111111111";
                }
            ];
            "args": [];
        },
        {
            "name": "closePhase";
            "discriminator": [
                43,
                184,
                248,
                51,
                38,
                186,
                72,
                53
            ];
            "accounts": [
                {
                    "name": "operator";
                    "signer": true;
                    "relations": [
                        "config"
                    ];
                },
                {
                    "name": "config";
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    99,
                                    111,
                                    110,
                                    102,
                                    105,
                                    103
                                ];
                            }
                        ];
                    };
                },
                {
                    "name": "pool";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    111,
                                    108
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool.poolId";
                                "account": "pool";
                            }
                        ];
                    };
                    "relations": [
                        "phase"
                    ];
                },
                {
                    "name": "phase";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    104,
                                    97,
                                    115,
                                    101
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool";
                            },
                            {
                                "kind": "account";
                                "path": "phase.index";
                                "account": "salePhase";
                            }
                        ];
                    };
                },
                {
                    "name": "admin";
                    "docs": [
                        "Required by `update_phase` once the pool is out of Draft; not read by `close_phase`."
                    ];
                    "signer": true;
                    "optional": true;
                }
            ];
            "args": [];
        },
        {
            "name": "closePool";
            "docs": [
                "Admin: close a Closed pool nobody holds and return its rent. Pass every",
                "sale phase as a remaining account."
            ];
            "discriminator": [
                140,
                189,
                209,
                23,
                239,
                62,
                239,
                11
            ];
            "accounts": [
                {
                    "name": "admin";
                    "signer": true;
                    "relations": [
                        "config"
                    ];
                },
                {
                    "name": "config";
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    99,
                                    111,
                                    110,
                                    102,
                                    105,
                                    103
                                ];
                            }
                        ];
                    };
                },
                {
                    "name": "pool";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    111,
                                    108
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool.poolId";
                                "account": "pool";
                            }
                        ];
                    };
                },
                {
                    "name": "issuerPosition";
                    "docs": [
                        "Holds unsold inventory; records who paid for the pool."
                    ];
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    115,
                                    105,
                                    116,
                                    105,
                                    111,
                                    110
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool";
                            },
                            {
                                "kind": "account";
                                "path": "pool.issuer";
                                "account": "pool";
                            }
                        ];
                    };
                },
                {
                    "name": "rentReceiver";
                    "writable": true;
                },
                {
                    "name": "unitMint";
                    "writable": true;
                    "relations": [
                        "pool"
                    ];
                },
                {
                    "name": "unitVault";
                    "writable": true;
                    "relations": [
                        "pool"
                    ];
                },
                {
                    "name": "paymentMint";
                    "relations": [
                        "pool"
                    ];
                },
                {
                    "name": "bidVault";
                    "writable": true;
                    "relations": [
                        "pool"
                    ];
                },
                {
                    "name": "yieldVault";
                    "writable": true;
                    "relations": [
                        "pool"
                    ];
                },
                {
                    "name": "saleVault";
                    "writable": true;
                    "relations": [
                        "pool"
                    ];
                },
                {
                    "name": "feeAccount";
                    "docs": [
                        "Receives any tokens left in the vaults beyond what is owed."
                    ];
                    "writable": true;
                },
                {
                    "name": "unitTokenProgram";
                    "address": "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb";
                },
                {
                    "name": "paymentTokenProgram";
                }
            ];
            "args": [];
        },
        {
            "name": "closePosition";
            "docs": [
                "Close an empty position; rent returns to whoever paid it."
            ];
            "discriminator": [
                123,
                134,
                81,
                0,
                49,
                68,
                98,
                98
            ];
            "accounts": [
                {
                    "name": "owner";
                    "signer": true;
                },
                {
                    "name": "pool";
                    "docs": [
                        "which case there is nothing left to settle. Bound by the Position's seeds."
                    ];
                },
                {
                    "name": "position";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    115,
                                    105,
                                    116,
                                    105,
                                    111,
                                    110
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool";
                            },
                            {
                                "kind": "account";
                                "path": "owner";
                            }
                        ];
                    };
                },
                {
                    "name": "rentPayer";
                    "writable": true;
                }
            ];
            "args": [];
        },
        {
            "name": "createPhase";
            "discriminator": [
                104,
                207,
                239,
                15,
                36,
                88,
                8,
                15
            ];
            "accounts": [
                {
                    "name": "operator";
                    "writable": true;
                    "signer": true;
                    "relations": [
                        "config"
                    ];
                },
                {
                    "name": "config";
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    99,
                                    111,
                                    110,
                                    102,
                                    105,
                                    103
                                ];
                            }
                        ];
                    };
                },
                {
                    "name": "pool";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    111,
                                    108
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool.poolId";
                                "account": "pool";
                            }
                        ];
                    };
                },
                {
                    "name": "phase";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    104,
                                    97,
                                    115,
                                    101
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool";
                            },
                            {
                                "kind": "account";
                                "path": "pool.phaseCount";
                                "account": "pool";
                            }
                        ];
                    };
                },
                {
                    "name": "systemProgram";
                    "address": "11111111111111111111111111111111";
                },
                {
                    "name": "admin";
                    "docs": [
                        "Required once the pool is out of Draft (`require_admin_after_draft`)."
                    ];
                    "signer": true;
                    "optional": true;
                }
            ];
            "args": [
                {
                    "name": "args";
                    "type": {
                        "defined": {
                            "name": "phaseArgs";
                        };
                    };
                }
            ];
        },
        {
            "name": "createPool";
            "discriminator": [
                233,
                146,
                209,
                142,
                207,
                104,
                64,
                188
            ];
            "accounts": [
                {
                    "name": "operator";
                    "writable": true;
                    "signer": true;
                    "relations": [
                        "config"
                    ];
                },
                {
                    "name": "config";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    99,
                                    111,
                                    110,
                                    102,
                                    105,
                                    103
                                ];
                            }
                        ];
                    };
                },
                {
                    "name": "pool";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    111,
                                    108
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "config.poolCount";
                                "account": "config";
                            }
                        ];
                    };
                },
                {
                    "name": "unitMint";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    109,
                                    105,
                                    110,
                                    116
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool";
                            }
                        ];
                    };
                },
                {
                    "name": "unitMetadata";
                    "docs": [
                        "against the Metaplex derivation, created by the Metaplex program."
                    ];
                    "writable": true;
                },
                {
                    "name": "unitVault";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    117,
                                    110,
                                    105,
                                    116,
                                    95,
                                    118,
                                    97,
                                    117,
                                    108,
                                    116
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool";
                            }
                        ];
                    };
                },
                {
                    "name": "paymentMint";
                },
                {
                    "name": "paymentMintConfig";
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    97,
                                    121,
                                    109,
                                    101,
                                    110,
                                    116,
                                    95,
                                    109,
                                    105,
                                    110,
                                    116
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "paymentMint";
                            }
                        ];
                    };
                },
                {
                    "name": "bidVault";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    98,
                                    105,
                                    100,
                                    95,
                                    118,
                                    97,
                                    117,
                                    108,
                                    116
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool";
                            }
                        ];
                    };
                },
                {
                    "name": "yieldVault";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    121,
                                    105,
                                    101,
                                    108,
                                    100,
                                    95,
                                    118,
                                    97,
                                    117,
                                    108,
                                    116
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool";
                            }
                        ];
                    };
                },
                {
                    "name": "saleVault";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    115,
                                    97,
                                    108,
                                    101,
                                    95,
                                    118,
                                    97,
                                    117,
                                    108,
                                    116
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool";
                            }
                        ];
                    };
                },
                {
                    "name": "issuerPosition";
                    "docs": [
                        "Holds the unsold inventory, so every unit always has an owner."
                    ];
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    115,
                                    105,
                                    116,
                                    105,
                                    111,
                                    110
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool";
                            },
                            {
                                "kind": "arg";
                                "path": "args.issuer";
                            }
                        ];
                    };
                },
                {
                    "name": "unitTokenProgram";
                    "address": "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb";
                },
                {
                    "name": "paymentTokenProgram";
                },
                {
                    "name": "tokenMetadataProgram";
                    "address": "metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s";
                },
                {
                    "name": "systemProgram";
                    "address": "11111111111111111111111111111111";
                },
                {
                    "name": "sysvarInstructions";
                    "address": "Sysvar1nstructions1111111111111111111111111";
                }
            ];
            "args": [
                {
                    "name": "args";
                    "type": {
                        "defined": {
                            "name": "createPoolArgs";
                        };
                    };
                }
            ];
        },
        {
            "name": "depositYield";
            "discriminator": [
                204,
                126,
                164,
                36,
                57,
                174,
                68,
                139
            ];
            "accounts": [
                {
                    "name": "distributor";
                    "signer": true;
                    "relations": [
                        "pool"
                    ];
                },
                {
                    "name": "config";
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    99,
                                    111,
                                    110,
                                    102,
                                    105,
                                    103
                                ];
                            }
                        ];
                    };
                },
                {
                    "name": "pool";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    111,
                                    108
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool.poolId";
                                "account": "pool";
                            }
                        ];
                    };
                },
                {
                    "name": "paymentMint";
                    "relations": [
                        "pool"
                    ];
                },
                {
                    "name": "distributorPaymentAccount";
                    "writable": true;
                },
                {
                    "name": "yieldVault";
                    "writable": true;
                    "relations": [
                        "pool"
                    ];
                },
                {
                    "name": "feeAccount";
                    "docs": [
                        "Receives the processing fee. Any payment-mint account owned by the",
                        "configured fee recipient."
                    ];
                    "writable": true;
                },
                {
                    "name": "paymentTokenProgram";
                }
            ];
            "args": [
                {
                    "name": "amount";
                    "type": "u64";
                }
            ];
        },
        {
            "name": "extendFillDeadline";
            "docs": [
                "Admin: more time to sell out, only before the deadline passes."
            ];
            "discriminator": [
                53,
                200,
                189,
                179,
                56,
                101,
                45,
                224
            ];
            "accounts": [
                {
                    "name": "admin";
                    "signer": true;
                    "relations": [
                        "config"
                    ];
                },
                {
                    "name": "config";
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    99,
                                    111,
                                    110,
                                    102,
                                    105,
                                    103
                                ];
                            }
                        ];
                    };
                },
                {
                    "name": "pool";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    111,
                                    108
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool.poolId";
                                "account": "pool";
                            }
                        ];
                    };
                }
            ];
            "args": [
                {
                    "name": "newDeadline";
                    "type": "i64";
                }
            ];
        },
        {
            "name": "fillBid";
            "docs": [
                "Sell into a buy order."
            ];
            "discriminator": [
                246,
                88,
                106,
                75,
                0,
                9,
                167,
                159
            ];
            "accounts": [
                {
                    "name": "taker";
                    "docs": [
                        "The seller."
                    ];
                    "signer": true;
                },
                {
                    "name": "payer";
                    "docs": [
                        "Pays account rent and may be the transaction's fee payer. It can be",
                        "the user or a sponsor such as DualMint; it gets no rights over the",
                        "user's units or money. DESIGN 6.8."
                    ];
                    "writable": true;
                    "signer": true;
                },
                {
                    "name": "config";
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    99,
                                    111,
                                    110,
                                    102,
                                    105,
                                    103
                                ];
                            }
                        ];
                    };
                },
                {
                    "name": "pool";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    111,
                                    108
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool.poolId";
                                "account": "pool";
                            }
                        ];
                    };
                    "relations": [
                        "order"
                    ];
                },
                {
                    "name": "order";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    111,
                                    114,
                                    100,
                                    101,
                                    114
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool";
                            },
                            {
                                "kind": "account";
                                "path": "order.maker";
                                "account": "order";
                            },
                            {
                                "kind": "account";
                                "path": "order.orderId";
                                "account": "order";
                            }
                        ];
                    };
                },
                {
                    "name": "maker";
                    "relations": [
                        "order"
                    ];
                },
                {
                    "name": "rentPayer";
                    "docs": [
                        "receives that rent back when the order closes."
                    ];
                    "writable": true;
                },
                {
                    "name": "makerPosition";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    115,
                                    105,
                                    116,
                                    105,
                                    111,
                                    110
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool";
                            },
                            {
                                "kind": "account";
                                "path": "maker";
                            }
                        ];
                    };
                },
                {
                    "name": "takerPosition";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    115,
                                    105,
                                    116,
                                    105,
                                    111,
                                    110
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool";
                            },
                            {
                                "kind": "account";
                                "path": "taker";
                            }
                        ];
                    };
                },
                {
                    "name": "kycRecord";
                    "docs": [
                        "The bidder's KYC record. Required when the pool has KYC switched on:",
                        "the bidder is the one receiving units."
                    ];
                    "optional": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    107,
                                    121,
                                    99
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "maker";
                            }
                        ];
                    };
                },
                {
                    "name": "unitMint";
                    "relations": [
                        "pool"
                    ];
                },
                {
                    "name": "takerUnitAccount";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "account";
                                "path": "taker";
                            },
                            {
                                "kind": "account";
                                "path": "unitTokenProgram";
                            },
                            {
                                "kind": "account";
                                "path": "unitMint";
                            }
                        ];
                        "program": {
                            "kind": "const";
                            "value": [
                                140,
                                151,
                                37,
                                143,
                                78,
                                36,
                                137,
                                241,
                                187,
                                61,
                                16,
                                41,
                                20,
                                142,
                                13,
                                131,
                                11,
                                90,
                                19,
                                153,
                                218,
                                255,
                                16,
                                132,
                                4,
                                142,
                                123,
                                216,
                                219,
                                233,
                                248,
                                89
                            ];
                        };
                    };
                },
                {
                    "name": "makerUnitAccount";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "account";
                                "path": "maker";
                            },
                            {
                                "kind": "account";
                                "path": "unitTokenProgram";
                            },
                            {
                                "kind": "account";
                                "path": "unitMint";
                            }
                        ];
                        "program": {
                            "kind": "const";
                            "value": [
                                140,
                                151,
                                37,
                                143,
                                78,
                                36,
                                137,
                                241,
                                187,
                                61,
                                16,
                                41,
                                20,
                                142,
                                13,
                                131,
                                11,
                                90,
                                19,
                                153,
                                218,
                                255,
                                16,
                                132,
                                4,
                                142,
                                123,
                                216,
                                219,
                                233,
                                248,
                                89
                            ];
                        };
                    };
                },
                {
                    "name": "paymentMint";
                    "relations": [
                        "pool"
                    ];
                },
                {
                    "name": "bidVault";
                    "writable": true;
                    "relations": [
                        "pool"
                    ];
                },
                {
                    "name": "takerPaymentAccount";
                    "docs": [
                        "The seller is paid into their own associated token account."
                    ];
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "account";
                                "path": "taker";
                            },
                            {
                                "kind": "account";
                                "path": "paymentTokenProgram";
                            },
                            {
                                "kind": "account";
                                "path": "paymentMint";
                            }
                        ];
                        "program": {
                            "kind": "const";
                            "value": [
                                140,
                                151,
                                37,
                                143,
                                78,
                                36,
                                137,
                                241,
                                187,
                                61,
                                16,
                                41,
                                20,
                                142,
                                13,
                                131,
                                11,
                                90,
                                19,
                                153,
                                218,
                                255,
                                16,
                                132,
                                4,
                                142,
                                123,
                                216,
                                219,
                                233,
                                248,
                                89
                            ];
                        };
                    };
                },
                {
                    "name": "feeRecipient";
                    "docs": [
                        "seller, the seller's payment account and the fee account are the same",
                        "account and Anchor refuses the duplicate before this handler runs",
                        "(audit 2026-11, P-L5; `place_listing` refuses such listings up front)."
                    ];
                },
                {
                    "name": "feeAccount";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "account";
                                "path": "feeRecipient";
                            },
                            {
                                "kind": "account";
                                "path": "paymentTokenProgram";
                            },
                            {
                                "kind": "account";
                                "path": "paymentMint";
                            }
                        ];
                        "program": {
                            "kind": "const";
                            "value": [
                                140,
                                151,
                                37,
                                143,
                                78,
                                36,
                                137,
                                241,
                                187,
                                61,
                                16,
                                41,
                                20,
                                142,
                                13,
                                131,
                                11,
                                90,
                                19,
                                153,
                                218,
                                255,
                                16,
                                132,
                                4,
                                142,
                                123,
                                216,
                                219,
                                233,
                                248,
                                89
                            ];
                        };
                    };
                },
                {
                    "name": "unitTokenProgram";
                    "address": "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb";
                },
                {
                    "name": "paymentTokenProgram";
                },
                {
                    "name": "associatedTokenProgram";
                    "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL";
                },
                {
                    "name": "systemProgram";
                    "address": "11111111111111111111111111111111";
                }
            ];
            "args": [
                {
                    "name": "units";
                    "type": "u64";
                },
                {
                    "name": "expectedPrice";
                    "type": "u64";
                }
            ];
        },
        {
            "name": "fillListing";
            "docs": [
                "Buy from a sell order."
            ];
            "discriminator": [
                207,
                127,
                12,
                109,
                233,
                168,
                239,
                173
            ];
            "accounts": [
                {
                    "name": "taker";
                    "docs": [
                        "The buyer."
                    ];
                    "signer": true;
                },
                {
                    "name": "payer";
                    "docs": [
                        "Pays account rent and may be the transaction's fee payer. It can be",
                        "the user or a sponsor such as DualMint; it gets no rights over the",
                        "user's units or money. DESIGN 6.8."
                    ];
                    "writable": true;
                    "signer": true;
                },
                {
                    "name": "config";
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    99,
                                    111,
                                    110,
                                    102,
                                    105,
                                    103
                                ];
                            }
                        ];
                    };
                },
                {
                    "name": "pool";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    111,
                                    108
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool.poolId";
                                "account": "pool";
                            }
                        ];
                    };
                    "relations": [
                        "order"
                    ];
                },
                {
                    "name": "order";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    111,
                                    114,
                                    100,
                                    101,
                                    114
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool";
                            },
                            {
                                "kind": "account";
                                "path": "order.maker";
                                "account": "order";
                            },
                            {
                                "kind": "account";
                                "path": "order.orderId";
                                "account": "order";
                            }
                        ];
                    };
                },
                {
                    "name": "maker";
                    "relations": [
                        "order"
                    ];
                },
                {
                    "name": "rentPayer";
                    "docs": [
                        "receives that rent back when the order closes."
                    ];
                    "writable": true;
                },
                {
                    "name": "makerPosition";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    115,
                                    105,
                                    116,
                                    105,
                                    111,
                                    110
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool";
                            },
                            {
                                "kind": "account";
                                "path": "maker";
                            }
                        ];
                    };
                },
                {
                    "name": "takerPosition";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    115,
                                    105,
                                    116,
                                    105,
                                    111,
                                    110
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool";
                            },
                            {
                                "kind": "account";
                                "path": "taker";
                            }
                        ];
                    };
                },
                {
                    "name": "kycRecord";
                    "docs": [
                        "The buyer's KYC record. Required when the pool has KYC switched on."
                    ];
                    "optional": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    107,
                                    121,
                                    99
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "taker";
                            }
                        ];
                    };
                },
                {
                    "name": "unitMint";
                    "relations": [
                        "pool"
                    ];
                },
                {
                    "name": "unitVault";
                    "docs": [
                        "`utils::token`."
                    ];
                    "writable": true;
                    "relations": [
                        "pool"
                    ];
                },
                {
                    "name": "takerUnitAccount";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "account";
                                "path": "taker";
                            },
                            {
                                "kind": "account";
                                "path": "unitTokenProgram";
                            },
                            {
                                "kind": "account";
                                "path": "unitMint";
                            }
                        ];
                        "program": {
                            "kind": "const";
                            "value": [
                                140,
                                151,
                                37,
                                143,
                                78,
                                36,
                                137,
                                241,
                                187,
                                61,
                                16,
                                41,
                                20,
                                142,
                                13,
                                131,
                                11,
                                90,
                                19,
                                153,
                                218,
                                255,
                                16,
                                132,
                                4,
                                142,
                                123,
                                216,
                                219,
                                233,
                                248,
                                89
                            ];
                        };
                    };
                },
                {
                    "name": "paymentMint";
                    "relations": [
                        "pool"
                    ];
                },
                {
                    "name": "takerPaymentAccount";
                    "writable": true;
                },
                {
                    "name": "makerPaymentAccount";
                    "docs": [
                        "The seller is paid into their own associated token account."
                    ];
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "account";
                                "path": "maker";
                            },
                            {
                                "kind": "account";
                                "path": "paymentTokenProgram";
                            },
                            {
                                "kind": "account";
                                "path": "paymentMint";
                            }
                        ];
                        "program": {
                            "kind": "const";
                            "value": [
                                140,
                                151,
                                37,
                                143,
                                78,
                                36,
                                137,
                                241,
                                187,
                                61,
                                16,
                                41,
                                20,
                                142,
                                13,
                                131,
                                11,
                                90,
                                19,
                                153,
                                218,
                                255,
                                16,
                                132,
                                4,
                                142,
                                123,
                                216,
                                219,
                                233,
                                248,
                                89
                            ];
                        };
                    };
                },
                {
                    "name": "feeRecipient";
                    "docs": [
                        "seller, the seller's payment account and the fee account are the same",
                        "account and Anchor refuses the duplicate before this handler runs",
                        "(audit 2026-11, P-L5; `place_listing` refuses such listings up front)."
                    ];
                },
                {
                    "name": "feeAccount";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "account";
                                "path": "feeRecipient";
                            },
                            {
                                "kind": "account";
                                "path": "paymentTokenProgram";
                            },
                            {
                                "kind": "account";
                                "path": "paymentMint";
                            }
                        ];
                        "program": {
                            "kind": "const";
                            "value": [
                                140,
                                151,
                                37,
                                143,
                                78,
                                36,
                                137,
                                241,
                                187,
                                61,
                                16,
                                41,
                                20,
                                142,
                                13,
                                131,
                                11,
                                90,
                                19,
                                153,
                                218,
                                255,
                                16,
                                132,
                                4,
                                142,
                                123,
                                216,
                                219,
                                233,
                                248,
                                89
                            ];
                        };
                    };
                },
                {
                    "name": "unitTokenProgram";
                    "address": "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb";
                },
                {
                    "name": "paymentTokenProgram";
                },
                {
                    "name": "associatedTokenProgram";
                    "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL";
                },
                {
                    "name": "systemProgram";
                    "address": "11111111111111111111111111111111";
                }
            ];
            "args": [
                {
                    "name": "units";
                    "type": "u64";
                },
                {
                    "name": "expectedPrice";
                    "type": "u64";
                }
            ];
        },
        {
            "name": "initializeConfig";
            "discriminator": [
                208,
                127,
                21,
                1,
                194,
                190,
                196,
                70
            ];
            "accounts": [
                {
                    "name": "upgradeAuthority";
                    "writable": true;
                    "signer": true;
                },
                {
                    "name": "config";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    99,
                                    111,
                                    110,
                                    102,
                                    105,
                                    103
                                ];
                            }
                        ];
                    };
                },
                {
                    "name": "program";
                    "address": "2JFCqpNb6Ng2Uj2gHQmdHyajSAJd5zRTRkHrgcc6b4C2";
                },
                {
                    "name": "programData";
                },
                {
                    "name": "systemProgram";
                    "address": "11111111111111111111111111111111";
                }
            ];
            "args": [
                {
                    "name": "params";
                    "type": {
                        "defined": {
                            "name": "initializeConfigParams";
                        };
                    };
                }
            ];
        },
        {
            "name": "issueProvenance";
            "docs": [
                "Operator attaches the first certificate. Required before a pool can",
                "be made Active."
            ];
            "discriminator": [
                113,
                177,
                121,
                20,
                112,
                104,
                210,
                107
            ];
            "accounts": [
                {
                    "name": "operator";
                    "writable": true;
                    "signer": true;
                    "relations": [
                        "config"
                    ];
                },
                {
                    "name": "config";
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    99,
                                    111,
                                    110,
                                    102,
                                    105,
                                    103
                                ];
                            }
                        ];
                    };
                },
                {
                    "name": "pool";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    111,
                                    108
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool.poolId";
                                "account": "pool";
                            }
                        ];
                    };
                },
                {
                    "name": "provenanceRecord";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    114,
                                    111,
                                    118,
                                    101,
                                    110,
                                    97,
                                    110,
                                    99,
                                    101
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool";
                            },
                            {
                                "kind": "const";
                                "value": [
                                    1,
                                    0,
                                    0,
                                    0
                                ];
                            }
                        ];
                    };
                },
                {
                    "name": "systemProgram";
                    "address": "11111111111111111111111111111111";
                }
            ];
            "args": [
                {
                    "name": "args";
                    "type": {
                        "defined": {
                            "name": "provenanceArgs";
                        };
                    };
                }
            ];
        },
        {
            "name": "openPosition";
            "discriminator": [
                135,
                128,
                47,
                77,
                15,
                152,
                240,
                49
            ];
            "accounts": [
                {
                    "name": "owner";
                    "signer": true;
                },
                {
                    "name": "payer";
                    "docs": [
                        "Pays the Position's rent. The owner or a sponsor. DESIGN 6.8."
                    ];
                    "writable": true;
                    "signer": true;
                },
                {
                    "name": "pool";
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    111,
                                    108
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool.poolId";
                                "account": "pool";
                            }
                        ];
                    };
                },
                {
                    "name": "position";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    115,
                                    105,
                                    116,
                                    105,
                                    111,
                                    110
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool";
                            },
                            {
                                "kind": "account";
                                "path": "owner";
                            }
                        ];
                    };
                },
                {
                    "name": "ownerAllowlist";
                    "docs": [
                        "Needed only when the owner is a program-derived address."
                    ];
                    "optional": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    111,
                                    119,
                                    110,
                                    101,
                                    114,
                                    95,
                                    97,
                                    108,
                                    108,
                                    111,
                                    119
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "owner";
                            }
                        ];
                    };
                },
                {
                    "name": "systemProgram";
                    "address": "11111111111111111111111111111111";
                }
            ];
            "args": [];
        },
        {
            "name": "placeBid";
            "docs": [
                "Offer to buy units; payment is escrowed."
            ];
            "discriminator": [
                238,
                77,
                148,
                91,
                200,
                151,
                92,
                146
            ];
            "accounts": [
                {
                    "name": "bidder";
                    "signer": true;
                },
                {
                    "name": "payer";
                    "docs": [
                        "Pays account rent and may be the transaction's fee payer. It can be",
                        "the user or a sponsor such as DualMint; it gets no rights over the",
                        "user's units or money. DESIGN 6.8."
                    ];
                    "writable": true;
                    "signer": true;
                },
                {
                    "name": "config";
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    99,
                                    111,
                                    110,
                                    102,
                                    105,
                                    103
                                ];
                            }
                        ];
                    };
                },
                {
                    "name": "pool";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    111,
                                    108
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool.poolId";
                                "account": "pool";
                            }
                        ];
                    };
                },
                {
                    "name": "paymentMintConfig";
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    97,
                                    121,
                                    109,
                                    101,
                                    110,
                                    116,
                                    95,
                                    109,
                                    105,
                                    110,
                                    116
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool.paymentMint";
                                "account": "pool";
                            }
                        ];
                    };
                },
                {
                    "name": "bidderPosition";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    115,
                                    105,
                                    116,
                                    105,
                                    111,
                                    110
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool";
                            },
                            {
                                "kind": "account";
                                "path": "bidder";
                            }
                        ];
                    };
                },
                {
                    "name": "kycRecord";
                    "docs": [
                        "Required when the pool has KYC switched on."
                    ];
                    "optional": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    107,
                                    121,
                                    99
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "bidder";
                            }
                        ];
                    };
                },
                {
                    "name": "order";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    111,
                                    114,
                                    100,
                                    101,
                                    114
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool";
                            },
                            {
                                "kind": "account";
                                "path": "bidder";
                            },
                            {
                                "kind": "account";
                                "path": "bidderPosition.nextOrderId";
                                "account": "position";
                            }
                        ];
                    };
                },
                {
                    "name": "paymentMint";
                    "relations": [
                        "pool"
                    ];
                },
                {
                    "name": "bidderPaymentAccount";
                    "writable": true;
                },
                {
                    "name": "bidVault";
                    "writable": true;
                    "relations": [
                        "pool"
                    ];
                },
                {
                    "name": "paymentTokenProgram";
                },
                {
                    "name": "systemProgram";
                    "address": "11111111111111111111111111111111";
                }
            ];
            "args": [
                {
                    "name": "units";
                    "type": "u64";
                },
                {
                    "name": "price";
                    "type": "u64";
                },
                {
                    "name": "expiresAt";
                    "type": "i64";
                }
            ];
        },
        {
            "name": "placeListing";
            "docs": [
                "Offer units for sale."
            ];
            "discriminator": [
                230,
                227,
                240,
                253,
                165,
                36,
                174,
                116
            ];
            "accounts": [
                {
                    "name": "seller";
                    "signer": true;
                },
                {
                    "name": "payer";
                    "docs": [
                        "Pays account rent and may be the transaction's fee payer. It can be",
                        "the user or a sponsor such as DualMint; it gets no rights over the",
                        "user's units or money. DESIGN 6.8."
                    ];
                    "writable": true;
                    "signer": true;
                },
                {
                    "name": "config";
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    99,
                                    111,
                                    110,
                                    102,
                                    105,
                                    103
                                ];
                            }
                        ];
                    };
                },
                {
                    "name": "pool";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    111,
                                    108
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool.poolId";
                                "account": "pool";
                            }
                        ];
                    };
                },
                {
                    "name": "paymentMintConfig";
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    97,
                                    121,
                                    109,
                                    101,
                                    110,
                                    116,
                                    95,
                                    109,
                                    105,
                                    110,
                                    116
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool.paymentMint";
                                "account": "pool";
                            }
                        ];
                    };
                },
                {
                    "name": "sellerPosition";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    115,
                                    105,
                                    116,
                                    105,
                                    111,
                                    110
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool";
                            },
                            {
                                "kind": "account";
                                "path": "seller";
                            }
                        ];
                    };
                },
                {
                    "name": "order";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    111,
                                    114,
                                    100,
                                    101,
                                    114
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool";
                            },
                            {
                                "kind": "account";
                                "path": "seller";
                            },
                            {
                                "kind": "account";
                                "path": "sellerPosition.nextOrderId";
                                "account": "position";
                            }
                        ];
                    };
                },
                {
                    "name": "unitMint";
                    "relations": [
                        "pool"
                    ];
                },
                {
                    "name": "unitVault";
                    "docs": [
                        "`utils::token`."
                    ];
                    "writable": true;
                    "relations": [
                        "pool"
                    ];
                },
                {
                    "name": "sellerUnitAccount";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "account";
                                "path": "seller";
                            },
                            {
                                "kind": "account";
                                "path": "unitTokenProgram";
                            },
                            {
                                "kind": "account";
                                "path": "unitMint";
                            }
                        ];
                        "program": {
                            "kind": "const";
                            "value": [
                                140,
                                151,
                                37,
                                143,
                                78,
                                36,
                                137,
                                241,
                                187,
                                61,
                                16,
                                41,
                                20,
                                142,
                                13,
                                131,
                                11,
                                90,
                                19,
                                153,
                                218,
                                255,
                                16,
                                132,
                                4,
                                142,
                                123,
                                216,
                                219,
                                233,
                                248,
                                89
                            ];
                        };
                    };
                },
                {
                    "name": "unitTokenProgram";
                    "address": "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb";
                },
                {
                    "name": "systemProgram";
                    "address": "11111111111111111111111111111111";
                }
            ];
            "args": [
                {
                    "name": "units";
                    "type": "u64";
                },
                {
                    "name": "price";
                    "type": "u64";
                },
                {
                    "name": "expiresAt";
                    "type": "i64";
                }
            ];
        },
        {
            "name": "refund";
            "docs": [
                "Returns a buyer's units and money after the pool missed its fill deadline."
            ];
            "discriminator": [
                2,
                96,
                183,
                251,
                63,
                208,
                46,
                46
            ];
            "accounts": [
                {
                    "name": "owner";
                    "signer": true;
                },
                {
                    "name": "payer";
                    "writable": true;
                    "signer": true;
                },
                {
                    "name": "config";
                    "docs": [
                        "Read for the time PRIMARY has spent paused, which does not count",
                        "against the deadline. DESIGN 6.3a."
                    ];
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    99,
                                    111,
                                    110,
                                    102,
                                    105,
                                    103
                                ];
                            }
                        ];
                    };
                },
                {
                    "name": "pool";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    111,
                                    108
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool.poolId";
                                "account": "pool";
                            }
                        ];
                    };
                },
                {
                    "name": "issuerPosition";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    115,
                                    105,
                                    116,
                                    105,
                                    111,
                                    110
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool";
                            },
                            {
                                "kind": "account";
                                "path": "pool.issuer";
                                "account": "pool";
                            }
                        ];
                    };
                },
                {
                    "name": "position";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    115,
                                    105,
                                    116,
                                    105,
                                    111,
                                    110
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool";
                            },
                            {
                                "kind": "account";
                                "path": "owner";
                            }
                        ];
                    };
                },
                {
                    "name": "unitMint";
                    "relations": [
                        "pool"
                    ];
                },
                {
                    "name": "unitVault";
                    "docs": [
                        "`utils::token`."
                    ];
                    "writable": true;
                    "relations": [
                        "pool"
                    ];
                },
                {
                    "name": "ownerUnitAccount";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "account";
                                "path": "owner";
                            },
                            {
                                "kind": "account";
                                "path": "unitTokenProgram";
                            },
                            {
                                "kind": "account";
                                "path": "unitMint";
                            }
                        ];
                        "program": {
                            "kind": "const";
                            "value": [
                                140,
                                151,
                                37,
                                143,
                                78,
                                36,
                                137,
                                241,
                                187,
                                61,
                                16,
                                41,
                                20,
                                142,
                                13,
                                131,
                                11,
                                90,
                                19,
                                153,
                                218,
                                255,
                                16,
                                132,
                                4,
                                142,
                                123,
                                216,
                                219,
                                233,
                                248,
                                89
                            ];
                        };
                    };
                },
                {
                    "name": "paymentMint";
                    "relations": [
                        "pool"
                    ];
                },
                {
                    "name": "saleVault";
                    "writable": true;
                    "relations": [
                        "pool"
                    ];
                },
                {
                    "name": "ownerPaymentAccount";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "account";
                                "path": "owner";
                            },
                            {
                                "kind": "account";
                                "path": "paymentTokenProgram";
                            },
                            {
                                "kind": "account";
                                "path": "paymentMint";
                            }
                        ];
                        "program": {
                            "kind": "const";
                            "value": [
                                140,
                                151,
                                37,
                                143,
                                78,
                                36,
                                137,
                                241,
                                187,
                                61,
                                16,
                                41,
                                20,
                                142,
                                13,
                                131,
                                11,
                                90,
                                19,
                                153,
                                218,
                                255,
                                16,
                                132,
                                4,
                                142,
                                123,
                                216,
                                219,
                                233,
                                248,
                                89
                            ];
                        };
                    };
                },
                {
                    "name": "unitTokenProgram";
                    "address": "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb";
                },
                {
                    "name": "paymentTokenProgram";
                },
                {
                    "name": "associatedTokenProgram";
                    "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL";
                },
                {
                    "name": "systemProgram";
                    "address": "11111111111111111111111111111111";
                }
            ];
            "args": [];
        },
        {
            "name": "releaseProceeds";
            "docs": [
                "Pays escrowed sale proceeds out once the pool is funded. Anyone may call."
            ];
            "discriminator": [
                195,
                182,
                102,
                33,
                7,
                85,
                239,
                238
            ];
            "accounts": [
                {
                    "name": "caller";
                    "signer": true;
                },
                {
                    "name": "config";
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    99,
                                    111,
                                    110,
                                    102,
                                    105,
                                    103
                                ];
                            }
                        ];
                    };
                },
                {
                    "name": "pool";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    111,
                                    108
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool.poolId";
                                "account": "pool";
                            }
                        ];
                    };
                },
                {
                    "name": "paymentMint";
                    "relations": [
                        "pool"
                    ];
                },
                {
                    "name": "saleVault";
                    "writable": true;
                    "relations": [
                        "pool"
                    ];
                },
                {
                    "name": "feeAccount";
                    "writable": true;
                },
                {
                    "name": "proceedsAccount";
                    "writable": true;
                },
                {
                    "name": "paymentTokenProgram";
                }
            ];
            "args": [];
        },
        {
            "name": "revokeKyc";
            "discriminator": [
                170,
                100,
                20,
                190,
                192,
                242,
                236,
                232
            ];
            "accounts": [
                {
                    "name": "kycAuthority";
                    "signer": true;
                    "relations": [
                        "config"
                    ];
                },
                {
                    "name": "config";
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    99,
                                    111,
                                    110,
                                    102,
                                    105,
                                    103
                                ];
                            }
                        ];
                    };
                },
                {
                    "name": "kycRecord";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    107,
                                    121,
                                    99
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "kycRecord.wallet";
                                "account": "kycRecord";
                            }
                        ];
                    };
                }
            ];
            "args": [];
        },
        {
            "name": "revokeOffcurveOwner";
            "discriminator": [
                128,
                160,
                78,
                119,
                147,
                186,
                33,
                154
            ];
            "accounts": [
                {
                    "name": "admin";
                    "writable": true;
                    "signer": true;
                    "relations": [
                        "config"
                    ];
                },
                {
                    "name": "config";
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    99,
                                    111,
                                    110,
                                    102,
                                    105,
                                    103
                                ];
                            }
                        ];
                    };
                },
                {
                    "name": "ownerAllowlist";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    111,
                                    119,
                                    110,
                                    101,
                                    114,
                                    95,
                                    97,
                                    108,
                                    108,
                                    111,
                                    119
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "ownerAllowlist.owner";
                                "account": "ownerAllowlist";
                            }
                        ];
                    };
                }
            ];
            "args": [];
        },
        {
            "name": "setKyc";
            "discriminator": [
                143,
                253,
                67,
                18,
                64,
                198,
                83,
                190
            ];
            "accounts": [
                {
                    "name": "kycAuthority";
                    "writable": true;
                    "signer": true;
                    "relations": [
                        "config"
                    ];
                },
                {
                    "name": "config";
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    99,
                                    111,
                                    110,
                                    102,
                                    105,
                                    103
                                ];
                            }
                        ];
                    };
                },
                {
                    "name": "kycRecord";
                    "docs": [
                        "Created on first approval, updated afterwards. Only the KYC authority",
                        "can reach this, so re-initialization is not a risk."
                    ];
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    107,
                                    121,
                                    99
                                ];
                            },
                            {
                                "kind": "arg";
                                "path": "wallet";
                            }
                        ];
                    };
                },
                {
                    "name": "systemProgram";
                    "address": "11111111111111111111111111111111";
                }
            ];
            "args": [
                {
                    "name": "wallet";
                    "type": "pubkey";
                },
                {
                    "name": "expiresAt";
                    "type": "i64";
                }
            ];
        },
        {
            "name": "setPaused";
            "discriminator": [
                91,
                60,
                125,
                192,
                176,
                225,
                166,
                218
            ];
            "accounts": [
                {
                    "name": "authority";
                    "signer": true;
                },
                {
                    "name": "config";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    99,
                                    111,
                                    110,
                                    102,
                                    105,
                                    103
                                ];
                            }
                        ];
                    };
                }
            ];
            "args": [
                {
                    "name": "setFlags";
                    "type": "u32";
                },
                {
                    "name": "clearFlags";
                    "type": "u32";
                }
            ];
        },
        {
            "name": "setPoolRoles";
            "discriminator": [
                220,
                48,
                77,
                175,
                190,
                103,
                25,
                18
            ];
            "accounts": [
                {
                    "name": "admin";
                    "signer": true;
                    "relations": [
                        "config"
                    ];
                },
                {
                    "name": "config";
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    99,
                                    111,
                                    110,
                                    102,
                                    105,
                                    103
                                ];
                            }
                        ];
                    };
                },
                {
                    "name": "pool";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    111,
                                    108
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool.poolId";
                                "account": "pool";
                            }
                        ];
                    };
                }
            ];
            "args": [
                {
                    "name": "params";
                    "type": {
                        "defined": {
                            "name": "setPoolRolesParams";
                        };
                    };
                }
            ];
        },
        {
            "name": "setPoolState";
            "discriminator": [
                20,
                104,
                205,
                0,
                74,
                96,
                94,
                19
            ];
            "accounts": [
                {
                    "name": "admin";
                    "signer": true;
                    "relations": [
                        "config"
                    ];
                },
                {
                    "name": "config";
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    99,
                                    111,
                                    110,
                                    102,
                                    105,
                                    103
                                ];
                            }
                        ];
                    };
                },
                {
                    "name": "pool";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    111,
                                    108
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool.poolId";
                                "account": "pool";
                            }
                        ];
                    };
                }
            ];
            "args": [
                {
                    "name": "newState";
                    "type": {
                        "defined": {
                            "name": "poolState";
                        };
                    };
                }
            ];
        },
        {
            "name": "setRoles";
            "discriminator": [
                119,
                86,
                129,
                161,
                55,
                23,
                250,
                12
            ];
            "accounts": [
                {
                    "name": "admin";
                    "signer": true;
                    "relations": [
                        "config"
                    ];
                },
                {
                    "name": "config";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    99,
                                    111,
                                    110,
                                    102,
                                    105,
                                    103
                                ];
                            }
                        ];
                    };
                }
            ];
            "args": [
                {
                    "name": "params";
                    "type": {
                        "defined": {
                            "name": "setRolesParams";
                        };
                    };
                }
            ];
        },
        {
            "name": "transferAdmin";
            "discriminator": [
                42,
                242,
                66,
                106,
                228,
                10,
                111,
                156
            ];
            "accounts": [
                {
                    "name": "admin";
                    "signer": true;
                    "relations": [
                        "config"
                    ];
                },
                {
                    "name": "config";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    99,
                                    111,
                                    110,
                                    102,
                                    105,
                                    103
                                ];
                            }
                        ];
                    };
                }
            ];
            "args": [
                {
                    "name": "newAdmin";
                    "type": "pubkey";
                }
            ];
        },
        {
            "name": "updateConfig";
            "discriminator": [
                29,
                158,
                252,
                191,
                10,
                83,
                219,
                99
            ];
            "accounts": [
                {
                    "name": "admin";
                    "signer": true;
                    "relations": [
                        "config"
                    ];
                },
                {
                    "name": "config";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    99,
                                    111,
                                    110,
                                    102,
                                    105,
                                    103
                                ];
                            }
                        ];
                    };
                }
            ];
            "args": [
                {
                    "name": "params";
                    "type": {
                        "defined": {
                            "name": "updateConfigParams";
                        };
                    };
                }
            ];
        },
        {
            "name": "updatePaymentMint";
            "discriminator": [
                103,
                200,
                100,
                90,
                226,
                110,
                233,
                32
            ];
            "accounts": [
                {
                    "name": "admin";
                    "signer": true;
                    "relations": [
                        "config"
                    ];
                },
                {
                    "name": "config";
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    99,
                                    111,
                                    110,
                                    102,
                                    105,
                                    103
                                ];
                            }
                        ];
                    };
                },
                {
                    "name": "paymentMint";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    97,
                                    121,
                                    109,
                                    101,
                                    110,
                                    116,
                                    95,
                                    109,
                                    105,
                                    110,
                                    116
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "paymentMint.mint";
                                "account": "paymentMint";
                            }
                        ];
                    };
                }
            ];
            "args": [
                {
                    "name": "enabled";
                    "type": "bool";
                },
                {
                    "name": "minOrderNotional";
                    "type": "u64";
                }
            ];
        },
        {
            "name": "updatePhase";
            "discriminator": [
                192,
                90,
                97,
                235,
                207,
                129,
                59,
                5
            ];
            "accounts": [
                {
                    "name": "operator";
                    "signer": true;
                    "relations": [
                        "config"
                    ];
                },
                {
                    "name": "config";
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    99,
                                    111,
                                    110,
                                    102,
                                    105,
                                    103
                                ];
                            }
                        ];
                    };
                },
                {
                    "name": "pool";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    111,
                                    108
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool.poolId";
                                "account": "pool";
                            }
                        ];
                    };
                    "relations": [
                        "phase"
                    ];
                },
                {
                    "name": "phase";
                    "writable": true;
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    104,
                                    97,
                                    115,
                                    101
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool";
                            },
                            {
                                "kind": "account";
                                "path": "phase.index";
                                "account": "salePhase";
                            }
                        ];
                    };
                },
                {
                    "name": "admin";
                    "docs": [
                        "Required by `update_phase` once the pool is out of Draft; not read by `close_phase`."
                    ];
                    "signer": true;
                    "optional": true;
                }
            ];
            "args": [
                {
                    "name": "args";
                    "type": {
                        "defined": {
                            "name": "phaseArgs";
                        };
                    };
                }
            ];
        },
        {
            "name": "updatePoolMetadata";
            "discriminator": [
                27,
                216,
                247,
                18,
                27,
                205,
                99,
                185
            ];
            "accounts": [
                {
                    "name": "operator";
                    "writable": true;
                    "signer": true;
                    "relations": [
                        "config"
                    ];
                },
                {
                    "name": "config";
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    99,
                                    111,
                                    110,
                                    102,
                                    105,
                                    103
                                ];
                            }
                        ];
                    };
                },
                {
                    "name": "pool";
                    "pda": {
                        "seeds": [
                            {
                                "kind": "const";
                                "value": [
                                    112,
                                    111,
                                    111,
                                    108
                                ];
                            },
                            {
                                "kind": "account";
                                "path": "pool.poolId";
                                "account": "pool";
                            }
                        ];
                    };
                },
                {
                    "name": "unitMint";
                    "relations": [
                        "pool"
                    ];
                },
                {
                    "name": "unitMetadata";
                    "writable": true;
                },
                {
                    "name": "unitTokenProgram";
                    "address": "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb";
                },
                {
                    "name": "tokenMetadataProgram";
                    "address": "metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s";
                },
                {
                    "name": "systemProgram";
                    "address": "11111111111111111111111111111111";
                },
                {
                    "name": "sysvarInstructions";
                    "address": "Sysvar1nstructions1111111111111111111111111";
                }
            ];
            "args": [
                {
                    "name": "args";
                    "type": {
                        "defined": {
                            "name": "updatePoolMetadataArgs";
                        };
                    };
                }
            ];
        }
    ];
    "accounts": [
        {
            "name": "config";
            "discriminator": [
                155,
                12,
                170,
                224,
                30,
                250,
                204,
                130
            ];
        },
        {
            "name": "kycRecord";
            "discriminator": [
                60,
                42,
                41,
                19,
                198,
                74,
                18,
                101
            ];
        },
        {
            "name": "order";
            "discriminator": [
                134,
                173,
                223,
                185,
                77,
                86,
                28,
                51
            ];
        },
        {
            "name": "ownerAllowlist";
            "discriminator": [
                179,
                74,
                39,
                158,
                3,
                125,
                95,
                184
            ];
        },
        {
            "name": "paymentMint";
            "discriminator": [
                234,
                73,
                102,
                104,
                105,
                211,
                251,
                238
            ];
        },
        {
            "name": "phaseReceipt";
            "discriminator": [
                120,
                134,
                246,
                166,
                145,
                148,
                223,
                205
            ];
        },
        {
            "name": "pool";
            "discriminator": [
                241,
                154,
                109,
                4,
                17,
                177,
                109,
                188
            ];
        },
        {
            "name": "position";
            "discriminator": [
                170,
                188,
                143,
                228,
                122,
                64,
                247,
                208
            ];
        },
        {
            "name": "provenanceRecord";
            "discriminator": [
                122,
                140,
                17,
                228,
                106,
                92,
                71,
                82
            ];
        },
        {
            "name": "salePhase";
            "discriminator": [
                196,
                44,
                37,
                123,
                255,
                181,
                199,
                230
            ];
        }
    ];
    "events": [
        {
            "name": "adminTransferStarted";
            "discriminator": [
                31,
                82,
                117,
                177,
                147,
                168,
                210,
                177
            ];
        },
        {
            "name": "adminTransferred";
            "discriminator": [
                255,
                147,
                182,
                5,
                199,
                217,
                38,
                179
            ];
        },
        {
            "name": "configInitialized";
            "discriminator": [
                181,
                49,
                200,
                156,
                19,
                167,
                178,
                91
            ];
        },
        {
            "name": "configUpdated";
            "discriminator": [
                40,
                241,
                230,
                122,
                11,
                19,
                198,
                194
            ];
        },
        {
            "name": "fillDeadlineExtended";
            "discriminator": [
                73,
                169,
                22,
                159,
                216,
                0,
                8,
                167
            ];
        },
        {
            "name": "kycSet";
            "discriminator": [
                18,
                13,
                141,
                164,
                48,
                16,
                164,
                93
            ];
        },
        {
            "name": "offcurveOwnerSet";
            "discriminator": [
                142,
                200,
                143,
                29,
                51,
                47,
                124,
                24
            ];
        },
        {
            "name": "orderCancelled";
            "discriminator": [
                108,
                56,
                128,
                68,
                168,
                113,
                168,
                239
            ];
        },
        {
            "name": "orderFilled";
            "discriminator": [
                120,
                124,
                109,
                66,
                249,
                116,
                174,
                30
            ];
        },
        {
            "name": "orderPlaced";
            "discriminator": [
                96,
                130,
                204,
                234,
                169,
                219,
                216,
                227
            ];
        },
        {
            "name": "pausedChanged";
            "discriminator": [
                12,
                10,
                153,
                247,
                60,
                115,
                137,
                69
            ];
        },
        {
            "name": "paymentMintSet";
            "discriminator": [
                114,
                210,
                157,
                18,
                176,
                11,
                247,
                186
            ];
        },
        {
            "name": "phaseClosed";
            "discriminator": [
                6,
                49,
                170,
                132,
                161,
                160,
                115,
                223
            ];
        },
        {
            "name": "phaseSet";
            "discriminator": [
                56,
                71,
                142,
                0,
                204,
                126,
                132,
                144
            ];
        },
        {
            "name": "poolClosedForGood";
            "discriminator": [
                55,
                29,
                165,
                55,
                202,
                11,
                216,
                229
            ];
        },
        {
            "name": "poolCreated";
            "discriminator": [
                202,
                44,
                41,
                88,
                104,
                220,
                157,
                82
            ];
        },
        {
            "name": "poolMetadataUpdated";
            "discriminator": [
                120,
                254,
                211,
                204,
                245,
                205,
                118,
                203
            ];
        },
        {
            "name": "poolRolesUpdated";
            "discriminator": [
                160,
                19,
                46,
                191,
                20,
                196,
                90,
                160
            ];
        },
        {
            "name": "poolStateChanged";
            "discriminator": [
                96,
                18,
                77,
                187,
                117,
                8,
                109,
                251
            ];
        },
        {
            "name": "positionClosed";
            "discriminator": [
                157,
                163,
                227,
                228,
                13,
                97,
                138,
                121
            ];
        },
        {
            "name": "positionOpened";
            "discriminator": [
                237,
                175,
                243,
                230,
                147,
                117,
                101,
                121
            ];
        },
        {
            "name": "primaryPurchase";
            "discriminator": [
                36,
                234,
                189,
                40,
                174,
                65,
                79,
                1
            ];
        },
        {
            "name": "proceedsRecipientAccepted";
            "discriminator": [
                182,
                250,
                191,
                20,
                171,
                138,
                190,
                242
            ];
        },
        {
            "name": "proceedsReleased";
            "discriminator": [
                107,
                103,
                208,
                113,
                148,
                73,
                57,
                19
            ];
        },
        {
            "name": "provenanceAmended";
            "discriminator": [
                50,
                143,
                167,
                24,
                166,
                167,
                202,
                77
            ];
        },
        {
            "name": "rolesUpdated";
            "discriminator": [
                81,
                37,
                176,
                32,
                30,
                204,
                251,
                246
            ];
        },
        {
            "name": "saleRefunded";
            "discriminator": [
                56,
                217,
                215,
                5,
                75,
                167,
                190,
                240
            ];
        },
        {
            "name": "yieldClaimed";
            "discriminator": [
                177,
                201,
                94,
                68,
                19,
                200,
                227,
                27
            ];
        },
        {
            "name": "yieldDeposited";
            "discriminator": [
                240,
                44,
                237,
                73,
                80,
                47,
                196,
                86
            ];
        }
    ];
    "errors": [
        {
            "code": 6000;
            "name": "unauthorized";
            "msg": "Signer is not authorized for this action";
        },
        {
            "code": 6001;
            "name": "notUpgradeAuthority";
            "msg": "Signer is not the program upgrade authority";
        },
        {
            "code": 6002;
            "name": "paused";
            "msg": "This action is paused";
        },
        {
            "code": 6003;
            "name": "feeTooHigh";
            "msg": "Fee exceeds the maximum fee";
        },
        {
            "code": 6004;
            "name": "invalidMaxFee";
            "msg": "Maximum fee can only be lowered and cannot exceed 100%";
        },
        {
            "code": 6005;
            "name": "invalidPauseFlags";
            "msg": "Unknown pause flag";
        },
        {
            "code": 6006;
            "name": "invalidLimits";
            "msg": "Order limits must be greater than zero";
        },
        {
            "code": 6007;
            "name": "noPendingAdmin";
            "msg": "No admin transfer is pending for this signer";
        },
        {
            "code": 6008;
            "name": "invalidTokenProgram";
            "msg": "Account is owned by an unsupported token program";
        },
        {
            "code": 6009;
            "name": "unsupportedMintExtension";
            "msg": "Payment mint has an extension that is not supported";
        },
        {
            "code": 6010;
            "name": "paymentMintNotAllowed";
            "msg": "Payment mint is not enabled";
        },
        {
            "code": 6011;
            "name": "mathOverflow";
            "msg": "Arithmetic overflow";
        },
        {
            "code": 6012;
            "name": "zeroAmount";
            "msg": "Amount must be greater than zero";
        },
        {
            "code": 6013;
            "name": "poolIdMismatch";
            "msg": "Pool id does not match the next pool id";
        },
        {
            "code": 6014;
            "name": "invalidStringLength";
            "msg": "A string argument is empty or too long";
        },
        {
            "code": 6015;
            "name": "invalidProvenanceHash";
            "msg": "Certificate hash must not be all zeros";
        },
        {
            "code": 6016;
            "name": "provenanceAlreadyIssued";
            "msg": "The first certificate has already been issued; use amend_provenance";
        },
        {
            "code": 6017;
            "name": "provenanceMissing";
            "msg": "The pool has no Proof of Authenticity certificate yet";
        },
        {
            "code": 6018;
            "name": "nothingToUpdate";
            "msg": "Nothing to update";
        },
        {
            "code": 6019;
            "name": "invalidPoolState";
            "msg": "Pool state can only move forward";
        },
        {
            "code": 6020;
            "name": "poolNotActive";
            "msg": "Pool is not active";
        },
        {
            "code": 6021;
            "name": "accountMismatch";
            "msg": "Account does not match the address stored on the pool";
        },
        {
            "code": 6022;
            "name": "invariantViolation";
            "msg": "A program invariant does not hold";
        },
        {
            "code": 6023;
            "name": "accountNotFrozen";
            "msg": "A unit token account is not frozen at rest";
        },
        {
            "code": 6024;
            "name": "invalidPhase";
            "msg": "Sale phase times, price or caps are invalid";
        },
        {
            "code": 6025;
            "name": "phaseNotActive";
            "msg": "Sale phase is not open";
        },
        {
            "code": 6026;
            "name": "phaseStarted";
            "msg": "Sale phase has started and can no longer be edited";
        },
        {
            "code": 6027;
            "name": "phaseAllocationExceeded";
            "msg": "Sale phases would allocate more units than the pool has";
        },
        {
            "code": 6028;
            "name": "phaseCapExceeded";
            "msg": "Purchase exceeds the units left in this phase";
        },
        {
            "code": 6029;
            "name": "walletCapExceeded";
            "msg": "Purchase exceeds this wallet's cap for the phase";
        },
        {
            "code": 6030;
            "name": "notAllowlisted";
            "msg": "Wallet is not on the allowlist for this phase";
        },
        {
            "code": 6031;
            "name": "priceTooHigh";
            "msg": "Phase price is above the buyer's maximum price";
        },
        {
            "code": 6032;
            "name": "kycRequired";
            "msg": "This pool requires an approved KYC record";
        },
        {
            "code": 6033;
            "name": "kycExpired";
            "msg": "KYC record has expired";
        },
        {
            "code": 6034;
            "name": "ownerOffCurve";
            "msg": "Position owner must be a wallet key or an allow-listed address";
        },
        {
            "code": 6035;
            "name": "cpiNotAllowed";
            "msg": "This instruction cannot be called by another program";
        },
        {
            "code": 6036;
            "name": "poolNotAcceptingYield";
            "msg": "Yield can be deposited only while the pool is Active or Matured";
        },
        {
            "code": 6037;
            "name": "invalidPrice";
            "msg": "Order price must be greater than zero";
        },
        {
            "code": 6038;
            "name": "belowMinNotional";
            "msg": "Order value is below the minimum for this payment mint";
        },
        {
            "code": 6039;
            "name": "invalidExpiry";
            "msg": "Order expiry must be in the future and within the maximum duration";
        },
        {
            "code": 6040;
            "name": "tooManyOpenOrders";
            "msg": "This position has too many open orders";
        },
        {
            "code": 6041;
            "name": "insufficientUnits";
            "msg": "Not enough units in the wallet";
        },
        {
            "code": 6042;
            "name": "wrongOrderSide";
            "msg": "Order is on the other side of the book";
        },
        {
            "code": 6043;
            "name": "fillExceedsOrder";
            "msg": "Fill is larger than what is left on the order";
        },
        {
            "code": 6044;
            "name": "priceMismatch";
            "msg": "Order price is not the price the taker expected";
        },
        {
            "code": 6045;
            "name": "orderExpired";
            "msg": "Order has expired";
        },
        {
            "code": 6046;
            "name": "orderNotExpired";
            "msg": "Only the maker can cancel an order before it expires";
        },
        {
            "code": 6047;
            "name": "selfTrade";
            "msg": "Maker and taker are the same";
        },
        {
            "code": 6048;
            "name": "positionNotEmpty";
            "msg": "Position still holds units, open orders or unclaimed yield";
        },
        {
            "code": 6049;
            "name": "poolNotSoldOut";
            "msg": "Yield can be deposited only once every unit in the pool has been sold";
        },
        {
            "code": 6050;
            "name": "poolNotFunded";
            "msg": "Trading opens once every unit in the pool has been sold";
        },
        {
            "code": 6051;
            "name": "fillDeadlinePassed";
            "msg": "The pool's fill deadline has passed";
        },
        {
            "code": 6052;
            "name": "poolNotFailed";
            "msg": "Refunds are available only after a pool misses its fill deadline";
        },
        {
            "code": 6053;
            "name": "invalidFillDeadline";
            "msg": "The fill deadline must be in the future, and can only be moved later before it passes";
        },
        {
            "code": 6054;
            "name": "poolFeeAboveCap";
            "msg": "Fee is above the configured ceiling";
        },
        {
            "code": 6055;
            "name": "proceedsAlreadyReleased";
            "msg": "Sale proceeds have already been released";
        },
        {
            "code": 6056;
            "name": "nothingToRefund";
            "msg": "Nothing to refund";
        },
        {
            "code": 6057;
            "name": "saleInProgress";
            "msg": "Not allowed while buyers' payments are held in escrow";
        },
        {
            "code": 6058;
            "name": "poolNotEmpty";
            "msg": "Units are still held, orders are open, or money is still owed in this pool";
        },
        {
            "code": 6059;
            "name": "zeroAddress";
            "msg": "A role cannot be the empty address";
        },
        {
            "code": 6060;
            "name": "roleConflict";
            "msg": "The distributor and the proceeds recipient must not be the fee recipient";
        },
        {
            "code": 6061;
            "name": "feeRecipientCannotSell";
            "msg": "The fee recipient cannot sell units";
        },
        {
            "code": 6062;
            "name": "proceedsRecipientNotAccepted";
            "msg": "The proceeds recipient has not accepted the role yet";
        },
        {
            "code": 6063;
            "name": "fillWindowTooLong";
            "msg": "Fill window is longer than the program allows";
        },
        {
            "code": 6064;
            "name": "phaseNeedsAdmin";
            "msg": "Once a pool is out of Draft, sale phases are created and changed with the admin's signature too";
        }
    ];
    "types": [
        {
            "name": "adminTransferStarted";
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "admin";
                        "type": "pubkey";
                    },
                    {
                        "name": "pendingAdmin";
                        "type": "pubkey";
                    }
                ];
            };
        },
        {
            "name": "adminTransferred";
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "oldAdmin";
                        "type": "pubkey";
                    },
                    {
                        "name": "newAdmin";
                        "type": "pubkey";
                    }
                ];
            };
        },
        {
            "name": "buyPrimaryArgs";
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "units";
                        "type": "u64";
                    },
                    {
                        "name": "maxPrice";
                        "docs": [
                            "The buyer's price limit per unit. Protects against a phase being",
                            "re-priced between signing and landing."
                        ];
                        "type": "u64";
                    },
                    {
                        "name": "allowlistCap";
                        "docs": [
                            "For an allowlisted phase: the wallet cap in the buyer's merkle leaf.",
                            "Ignored for a public phase."
                        ];
                        "type": "u64";
                    },
                    {
                        "name": "proof";
                        "docs": [
                            "For an allowlisted phase: the merkle proof. Empty for a public phase."
                        ];
                        "type": {
                            "vec": {
                                "array": [
                                    "u8",
                                    32
                                ];
                            };
                        };
                    }
                ];
            };
        },
        {
            "name": "config";
            "docs": [
                "Global configuration. One per program. Seeds: [\"config\"]. DESIGN 5.1."
            ];
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "admin";
                        "docs": [
                            "Squads multisig in production."
                        ];
                        "type": "pubkey";
                    },
                    {
                        "name": "pendingAdmin";
                        "docs": [
                            "Set by `transfer_admin`, cleared by `accept_admin`. Default = none."
                        ];
                        "type": "pubkey";
                    },
                    {
                        "name": "operator";
                        "docs": [
                            "Creates pools and sale phases."
                        ];
                        "type": "pubkey";
                    },
                    {
                        "name": "pauser";
                        "docs": [
                            "Can set pause flags. Cannot clear them."
                        ];
                        "type": "pubkey";
                    },
                    {
                        "name": "kycAuthority";
                        "docs": [
                            "Writes and revokes KYC records."
                        ];
                        "type": "pubkey";
                    },
                    {
                        "name": "feeRecipient";
                        "docs": [
                            "Wallet that receives secondary-market fees (to its ATA)."
                        ];
                        "type": "pubkey";
                    },
                    {
                        "name": "feeBps";
                        "docs": [
                            "Secondary-market fee in basis points."
                        ];
                        "type": "u16";
                    },
                    {
                        "name": "maxFeeBps";
                        "docs": [
                            "Ceiling for `fee_bps`. Can only be lowered after init."
                        ];
                        "type": "u16";
                    },
                    {
                        "name": "pausedFlags";
                        "docs": [
                            "Bitfield of `constants::pause::*`."
                        ];
                        "type": "u32";
                    },
                    {
                        "name": "cpiGuardEnabled";
                        "docs": [
                            "When true, user trade instructions must be top-level (no CPI). DESIGN 3.4."
                        ];
                        "type": "bool";
                    },
                    {
                        "name": "maxOrderDuration";
                        "docs": [
                            "Longest allowed order lifetime, in seconds."
                        ];
                        "type": "i64";
                    },
                    {
                        "name": "maxOpenOrdersPerPosition";
                        "type": "u16";
                    },
                    {
                        "name": "poolCount";
                        "docs": [
                            "Next pool id."
                        ];
                        "type": "u64";
                    },
                    {
                        "name": "bump";
                        "type": "u8";
                    },
                    {
                        "name": "maxOriginationFeeBps";
                        "docs": [
                            "Ceilings for the per-pool origination and processing fees. They bind",
                            "only when a pool is created; a pool's own fees never change."
                        ];
                        "type": "u16";
                    },
                    {
                        "name": "maxProcessingFeeBps";
                        "type": "u16";
                    },
                    {
                        "name": "maxFillWindow";
                        "docs": [
                            "Longest time a pool may stay on sale, in seconds from creation,",
                            "including extensions. Zero until the admin sets it; pools cannot be",
                            "created before then. Bounds how long buyers' money can be held."
                        ];
                        "type": "i64";
                    },
                    {
                        "name": "primaryPausedSeconds";
                        "docs": [
                            "Seconds PRIMARY has spent paused in pauses that have ended. Pools add",
                            "paused time to their fill deadline, so a pause cannot make a sale fail",
                            "(audit 2026-11, P-L2). DESIGN 6.3a."
                        ];
                        "type": "i64";
                    },
                    {
                        "name": "primaryPausedSince";
                        "docs": [
                            "When the current PRIMARY pause started. Meaningful only while",
                            "`primary_pause_open`."
                        ];
                        "type": "i64";
                    },
                    {
                        "name": "primaryPauseOpen";
                        "docs": [
                            "A PRIMARY pause is running and is being timed. False for a pause that",
                            "was already set when this field was added (it is never counted)."
                        ];
                        "type": "bool";
                    },
                    {
                        "name": "reserved";
                        "type": {
                            "array": [
                                "u8",
                                99
                            ];
                        };
                    }
                ];
            };
        },
        {
            "name": "configInitialized";
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "admin";
                        "type": "pubkey";
                    },
                    {
                        "name": "feeRecipient";
                        "type": "pubkey";
                    },
                    {
                        "name": "feeBps";
                        "type": "u16";
                    },
                    {
                        "name": "maxFeeBps";
                        "type": "u16";
                    }
                ];
            };
        },
        {
            "name": "configUpdated";
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "feeRecipient";
                        "type": "pubkey";
                    },
                    {
                        "name": "feeBps";
                        "type": "u16";
                    },
                    {
                        "name": "maxFeeBps";
                        "type": "u16";
                    },
                    {
                        "name": "cpiGuardEnabled";
                        "type": "bool";
                    },
                    {
                        "name": "maxOrderDuration";
                        "type": "i64";
                    },
                    {
                        "name": "maxOpenOrdersPerPosition";
                        "type": "u16";
                    }
                ];
            };
        },
        {
            "name": "createPoolArgs";
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "expectedPoolId";
                        "docs": [
                            "Must equal `config.pool_count`. The certificate is built for a specific",
                            "mint address, which depends on the pool id; this stops the pool landing",
                            "on a different id if another pool is created first. DESIGN 7.4."
                        ];
                        "type": "u64";
                    },
                    {
                        "name": "unitsTotal";
                        "docs": [
                            "Number of units. This is the mint's fixed supply."
                        ];
                        "type": "u64";
                    },
                    {
                        "name": "name";
                        "type": "string";
                    },
                    {
                        "name": "symbol";
                        "type": "string";
                    },
                    {
                        "name": "uri";
                        "docs": [
                            "Off-chain metadata JSON: image, attributes, and the provenance section",
                            "linking the certificate. DESIGN 7.2."
                        ];
                        "type": "string";
                    },
                    {
                        "name": "issuer";
                        "type": "pubkey";
                    },
                    {
                        "name": "proceedsRecipient";
                        "type": "pubkey";
                    },
                    {
                        "name": "distributor";
                        "type": "pubkey";
                    },
                    {
                        "name": "kycRequired";
                        "type": "bool";
                    },
                    {
                        "name": "fillDeadline";
                        "docs": [
                            "Unix time by which every unit must be sold, or buyers can take their",
                            "money back. DESIGN 6.3a."
                        ];
                        "type": "i64";
                    },
                    {
                        "name": "originationFeeBps";
                        "docs": [
                            "Basis points of sale proceeds, at most `config.max_origination_fee_bps`."
                        ];
                        "type": "u16";
                    },
                    {
                        "name": "processingFeeBps";
                        "docs": [
                            "Basis points of each yield deposit, at most `config.max_processing_fee_bps`."
                        ];
                        "type": "u16";
                    }
                ];
            };
        },
        {
            "name": "fillDeadlineExtended";
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "pool";
                        "type": "pubkey";
                    },
                    {
                        "name": "fillDeadline";
                        "type": "i64";
                    }
                ];
            };
        },
        {
            "name": "initializeConfigParams";
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "admin";
                        "type": "pubkey";
                    },
                    {
                        "name": "operator";
                        "type": "pubkey";
                    },
                    {
                        "name": "pauser";
                        "type": "pubkey";
                    },
                    {
                        "name": "kycAuthority";
                        "type": "pubkey";
                    },
                    {
                        "name": "feeRecipient";
                        "type": "pubkey";
                    },
                    {
                        "name": "feeBps";
                        "type": "u16";
                    },
                    {
                        "name": "maxFeeBps";
                        "type": "u16";
                    },
                    {
                        "name": "cpiGuardEnabled";
                        "type": "bool";
                    },
                    {
                        "name": "maxOrderDuration";
                        "type": "i64";
                    },
                    {
                        "name": "maxOpenOrdersPerPosition";
                        "type": "u16";
                    }
                ];
            };
        },
        {
            "name": "kycRecord";
            "docs": [
                "KYC status for one wallet. Seeds: [\"kyc\", wallet]. Written only by",
                "`Config.kyc_authority`. No personal data is stored on chain. DESIGN 5.8."
            ];
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "wallet";
                        "type": "pubkey";
                    },
                    {
                        "name": "approved";
                        "type": "bool";
                    },
                    {
                        "name": "expiresAt";
                        "docs": [
                            "Unix time after which the approval no longer counts."
                        ];
                        "type": "i64";
                    },
                    {
                        "name": "bump";
                        "type": "u8";
                    }
                ];
            };
        },
        {
            "name": "kycSet";
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "wallet";
                        "type": "pubkey";
                    },
                    {
                        "name": "approved";
                        "type": "bool";
                    },
                    {
                        "name": "expiresAt";
                        "type": "i64";
                    }
                ];
            };
        },
        {
            "name": "offcurveOwnerSet";
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "owner";
                        "type": "pubkey";
                    },
                    {
                        "name": "allowed";
                        "type": "bool";
                    }
                ];
            };
        },
        {
            "name": "order";
            "docs": [
                "One resting order. Seeds: [\"order\", pool, maker, order_id]. DESIGN 5.7.",
                "",
                "Field order is fixed so indexers can filter with `memcmp`: `pool` at byte",
                "offset 8, `side` at 40, `maker` at 41. Do not reorder the first three fields."
            ];
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "pool";
                        "type": "pubkey";
                    },
                    {
                        "name": "side";
                        "type": {
                            "defined": {
                                "name": "orderSide";
                            };
                        };
                    },
                    {
                        "name": "maker";
                        "type": "pubkey";
                    },
                    {
                        "name": "orderId";
                        "docs": [
                            "From `Position.next_order_id`. Never reused, so a closed order's address",
                            "cannot come back as a different order."
                        ];
                        "type": "u64";
                    },
                    {
                        "name": "price";
                        "docs": [
                            "Payment base units per unit."
                        ];
                        "type": "u64";
                    },
                    {
                        "name": "unitsInitial";
                        "type": "u64";
                    },
                    {
                        "name": "unitsRemaining";
                        "type": "u64";
                    },
                    {
                        "name": "feeBps";
                        "docs": [
                            "`Config.fee_bps` when the order was placed. A later fee change does not",
                            "affect a resting order."
                        ];
                        "type": "u16";
                    },
                    {
                        "name": "createdAt";
                        "type": "i64";
                    },
                    {
                        "name": "expiresAt";
                        "type": "i64";
                    },
                    {
                        "name": "bump";
                        "type": "u8";
                    },
                    {
                        "name": "rentPayer";
                        "docs": [
                            "Who paid this account's rent. The rent returns here when the order",
                            "closes, so a sponsor's money cannot be collected by the maker."
                        ];
                        "type": "pubkey";
                    },
                    {
                        "name": "reserved";
                        "docs": [
                            "Spare space for future fields without a migration."
                        ];
                        "type": {
                            "array": [
                                "u8",
                                64
                            ];
                        };
                    }
                ];
            };
        },
        {
            "name": "orderCancelled";
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "pool";
                        "type": "pubkey";
                    },
                    {
                        "name": "order";
                        "type": "pubkey";
                    },
                    {
                        "name": "maker";
                        "type": "pubkey";
                    },
                    {
                        "name": "side";
                        "type": "u8";
                    },
                    {
                        "name": "unitsReturned";
                        "type": "u64";
                    },
                    {
                        "name": "paymentReturned";
                        "type": "u64";
                    },
                    {
                        "name": "cancelledBy";
                        "type": "pubkey";
                    }
                ];
            };
        },
        {
            "name": "orderFilled";
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "pool";
                        "type": "pubkey";
                    },
                    {
                        "name": "order";
                        "type": "pubkey";
                    },
                    {
                        "name": "maker";
                        "type": "pubkey";
                    },
                    {
                        "name": "taker";
                        "type": "pubkey";
                    },
                    {
                        "name": "side";
                        "type": "u8";
                    },
                    {
                        "name": "price";
                        "type": "u64";
                    },
                    {
                        "name": "units";
                        "type": "u64";
                    },
                    {
                        "name": "unitsRemaining";
                        "type": "u64";
                    },
                    {
                        "name": "gross";
                        "docs": [
                            "price x units."
                        ];
                        "type": "u64";
                    },
                    {
                        "name": "fee";
                        "docs": [
                            "Marketplace fee, taken out of the seller's proceeds."
                        ];
                        "type": "u64";
                    },
                    {
                        "name": "closed";
                        "type": "bool";
                    }
                ];
            };
        },
        {
            "name": "orderPlaced";
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "pool";
                        "type": "pubkey";
                    },
                    {
                        "name": "order";
                        "type": "pubkey";
                    },
                    {
                        "name": "maker";
                        "type": "pubkey";
                    },
                    {
                        "name": "orderId";
                        "type": "u64";
                    },
                    {
                        "name": "side";
                        "docs": [
                            "0 = bid, 1 = ask."
                        ];
                        "type": "u8";
                    },
                    {
                        "name": "price";
                        "type": "u64";
                    },
                    {
                        "name": "units";
                        "type": "u64";
                    },
                    {
                        "name": "feeBps";
                        "type": "u16";
                    },
                    {
                        "name": "expiresAt";
                        "type": "i64";
                    }
                ];
            };
        },
        {
            "name": "orderSide";
            "type": {
                "kind": "enum";
                "variants": [
                    {
                        "name": "bid";
                    },
                    {
                        "name": "ask";
                    }
                ];
            };
        },
        {
            "name": "ownerAllowlist";
            "docs": [
                "Presence of this account lets a program-derived address own a Position",
                "(e.g. a Squads vault). Seeds: [\"owner_allow\", owner]. DESIGN 3.4, 5.9."
            ];
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "owner";
                        "type": "pubkey";
                    },
                    {
                        "name": "bump";
                        "type": "u8";
                    }
                ];
            };
        },
        {
            "name": "pausedChanged";
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "by";
                        "type": "pubkey";
                    },
                    {
                        "name": "pausedFlags";
                        "type": "u32";
                    }
                ];
            };
        },
        {
            "name": "paymentMint";
            "docs": [
                "A mint accepted as payment (e.g. USDC). Seeds: [\"payment_mint\", mint]. DESIGN 5.2."
            ];
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "mint";
                        "type": "pubkey";
                    },
                    {
                        "name": "enabled";
                        "type": "bool";
                    },
                    {
                        "name": "minOrderNotional";
                        "docs": [
                            "Smallest order value accepted, in base units of this mint."
                        ];
                        "type": "u64";
                    },
                    {
                        "name": "bump";
                        "type": "u8";
                    }
                ];
            };
        },
        {
            "name": "paymentMintSet";
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "mint";
                        "type": "pubkey";
                    },
                    {
                        "name": "enabled";
                        "type": "bool";
                    },
                    {
                        "name": "minOrderNotional";
                        "type": "u64";
                    }
                ];
            };
        },
        {
            "name": "phaseArgs";
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "startTs";
                        "type": "i64";
                    },
                    {
                        "name": "endTs";
                        "type": "i64";
                    },
                    {
                        "name": "price";
                        "docs": [
                            "Payment base units per unit."
                        ];
                        "type": "u64";
                    },
                    {
                        "name": "phaseCap";
                        "type": "u64";
                    },
                    {
                        "name": "perWalletCap";
                        "type": "u64";
                    },
                    {
                        "name": "merkleRoot";
                        "docs": [
                            "All zeros for a public phase."
                        ];
                        "type": {
                            "array": [
                                "u8",
                                32
                            ];
                        };
                    }
                ];
            };
        },
        {
            "name": "phaseClosed";
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "pool";
                        "type": "pubkey";
                    },
                    {
                        "name": "phase";
                        "type": "pubkey";
                    },
                    {
                        "name": "sold";
                        "type": "u64";
                    }
                ];
            };
        },
        {
            "name": "phaseReceipt";
            "docs": [
                "Units a wallet has bought in one phase. Seeds: [\"receipt\", phase, buyer]. DESIGN 5.5."
            ];
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "bought";
                        "type": "u64";
                    },
                    {
                        "name": "bump";
                        "type": "u8";
                    }
                ];
            };
        },
        {
            "name": "phaseSet";
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "pool";
                        "type": "pubkey";
                    },
                    {
                        "name": "phase";
                        "type": "pubkey";
                    },
                    {
                        "name": "index";
                        "type": "u16";
                    },
                    {
                        "name": "startTs";
                        "type": "i64";
                    },
                    {
                        "name": "endTs";
                        "type": "i64";
                    },
                    {
                        "name": "price";
                        "type": "u64";
                    },
                    {
                        "name": "phaseCap";
                        "type": "u64";
                    },
                    {
                        "name": "perWalletCap";
                        "type": "u64";
                    },
                    {
                        "name": "allowlisted";
                        "type": "bool";
                    }
                ];
            };
        },
        {
            "name": "pool";
            "docs": [
                "One pool of machines = one unit mint. Seeds: [\"pool\", pool_id]. DESIGN 5.3.",
                "",
                "The Pool PDA is the unit mint's freeze authority and metadata update",
                "authority, and the owner of the three vaults."
            ];
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "poolId";
                        "type": "u64";
                    },
                    {
                        "name": "unitMint";
                        "docs": [
                            "PDA [\"mint\", pool]. Token-2022, 0 decimals."
                        ];
                        "type": "pubkey";
                    },
                    {
                        "name": "paymentMint";
                        "type": "pubkey";
                    },
                    {
                        "name": "unitVault";
                        "docs": [
                            "Holds unsold inventory and units in open sell orders."
                        ];
                        "type": "pubkey";
                    },
                    {
                        "name": "bidVault";
                        "docs": [
                            "Holds payment escrowed by open bids."
                        ];
                        "type": "pubkey";
                    },
                    {
                        "name": "yieldVault";
                        "docs": [
                            "Holds deposited yield that has not been claimed."
                        ];
                        "type": "pubkey";
                    },
                    {
                        "name": "issuer";
                        "docs": [
                            "Owner of the inventory Position; earns yield on unsold units."
                        ];
                        "type": "pubkey";
                    },
                    {
                        "name": "proceedsRecipient";
                        "docs": [
                            "Wallet that receives primary-sale proceeds."
                        ];
                        "type": "pubkey";
                    },
                    {
                        "name": "distributor";
                        "docs": [
                            "May call `deposit_yield` for this pool."
                        ];
                        "type": "pubkey";
                    },
                    {
                        "name": "unitsTotal";
                        "type": "u64";
                    },
                    {
                        "name": "unitsInventory";
                        "type": "u64";
                    },
                    {
                        "name": "unitsListed";
                        "type": "u64";
                    },
                    {
                        "name": "bidEscrowTotal";
                        "type": "u64";
                    },
                    {
                        "name": "yieldIndex";
                        "docs": [
                            "Cumulative yield per unit, scaled by YIELD_SCALE."
                        ];
                        "type": "u128";
                    },
                    {
                        "name": "indexRemainder";
                        "docs": [
                            "Carry from the last deposit's division, so no dust is lost."
                        ];
                        "type": "u128";
                    },
                    {
                        "name": "yieldDepositedTotal";
                        "type": "u64";
                    },
                    {
                        "name": "yieldClaimedTotal";
                        "type": "u64";
                    },
                    {
                        "name": "state";
                        "type": {
                            "defined": {
                                "name": "poolState";
                            };
                        };
                    },
                    {
                        "name": "kycRequired";
                        "type": "bool";
                    },
                    {
                        "name": "phaseCount";
                        "type": "u16";
                    },
                    {
                        "name": "phaseUnitsAllocated";
                        "docs": [
                            "Units promised to sale phases that are not yet sold or released.",
                            "Keeps the sum of phase caps within the unsold inventory."
                        ];
                        "type": "u64";
                    },
                    {
                        "name": "provenanceHash";
                        "docs": [
                            "SHA-256 of the current Proof of Authenticity certificate. DESIGN 7."
                        ];
                        "type": {
                            "array": [
                                "u8",
                                32
                            ];
                        };
                    },
                    {
                        "name": "provenanceVersion";
                        "type": "u32";
                    },
                    {
                        "name": "bump";
                        "type": "u8";
                    },
                    {
                        "name": "mintBump";
                        "type": "u8";
                    },
                    {
                        "name": "unitVaultBump";
                        "type": "u8";
                    },
                    {
                        "name": "bidVaultBump";
                        "type": "u8";
                    },
                    {
                        "name": "yieldVaultBump";
                        "type": "u8";
                    },
                    {
                        "name": "fillDeadline";
                        "docs": [
                            "Last moment units can be bought. If the pool is not sold out by then,",
                            "the sale has failed and buyers can take their money back. Zero only on",
                            "pools created before this field existed (no escrow, no refunds).",
                            "DESIGN 6.3a."
                        ];
                        "type": "i64";
                    },
                    {
                        "name": "saleVault";
                        "docs": [
                            "PDA [\"sale_vault\", pool]. Holds primary-sale payments until release or",
                            "refund."
                        ];
                        "type": "pubkey";
                    },
                    {
                        "name": "saleEscrowTotal";
                        "docs": [
                            "Payments held in the sale vault. The vault must hold at least this."
                        ];
                        "type": "u64";
                    },
                    {
                        "name": "originationFeeBps";
                        "docs": [
                            "DualMint's origination fee, in basis points of the sale proceeds, taken",
                            "when proceeds are released. Fixed at pool creation."
                        ];
                        "type": "u16";
                    },
                    {
                        "name": "processingFeeBps";
                        "docs": [
                            "DualMint's processing fee, in basis points of each yield deposit (the",
                            "gross cash flow). Fixed at pool creation."
                        ];
                        "type": "u16";
                    },
                    {
                        "name": "proceedsReleased";
                        "docs": [
                            "Set once the proceeds have left the sale vault."
                        ];
                        "type": "bool";
                    },
                    {
                        "name": "saleVaultBump";
                        "type": "u8";
                    },
                    {
                        "name": "fillDeadlineLimit";
                        "docs": [
                            "Latest the fill deadline can ever be, fixed at creation (creation time",
                            "plus `config.max_fill_window`). Extensions cannot go past it."
                        ];
                        "type": "i64";
                    },
                    {
                        "name": "primaryPausedAtCreate";
                        "docs": [
                            "`config.primary_paused_total` when the pool was created. Paused time",
                            "after that is added to the deadline (audit 2026-11, P-L2). DESIGN 6.3a."
                        ];
                        "type": "i64";
                    },
                    {
                        "name": "proceedsRecipientAccepted";
                        "docs": [
                            "The proceeds recipient has signed `accept_proceeds_recipient`. Proceeds",
                            "cannot be released before, so a mistyped or unusable address cannot",
                            "receive them (audit 2026-11, P-L3). Cleared when the recipient changes."
                        ];
                        "type": "bool";
                    },
                    {
                        "name": "reserved";
                        "type": {
                            "array": [
                                "u8",
                                57
                            ];
                        };
                    }
                ];
            };
        },
        {
            "name": "poolClosedForGood";
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "pool";
                        "type": "pubkey";
                    },
                    {
                        "name": "poolId";
                        "type": "u64";
                    },
                    {
                        "name": "unitsBurned";
                        "type": "u64";
                    },
                    {
                        "name": "sweptToFeeRecipient";
                        "type": "u64";
                    },
                    {
                        "name": "rentTo";
                        "type": "pubkey";
                    }
                ];
            };
        },
        {
            "name": "poolCreated";
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "pool";
                        "type": "pubkey";
                    },
                    {
                        "name": "poolId";
                        "type": "u64";
                    },
                    {
                        "name": "unitMint";
                        "type": "pubkey";
                    },
                    {
                        "name": "paymentMint";
                        "type": "pubkey";
                    },
                    {
                        "name": "unitsTotal";
                        "type": "u64";
                    },
                    {
                        "name": "issuer";
                        "type": "pubkey";
                    },
                    {
                        "name": "kycRequired";
                        "type": "bool";
                    }
                ];
            };
        },
        {
            "name": "poolMetadataUpdated";
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "pool";
                        "type": "pubkey";
                    },
                    {
                        "name": "name";
                        "type": "string";
                    },
                    {
                        "name": "symbol";
                        "type": "string";
                    },
                    {
                        "name": "uri";
                        "type": "string";
                    }
                ];
            };
        },
        {
            "name": "poolRolesUpdated";
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "pool";
                        "type": "pubkey";
                    },
                    {
                        "name": "distributor";
                        "type": "pubkey";
                    },
                    {
                        "name": "proceedsRecipient";
                        "type": "pubkey";
                    },
                    {
                        "name": "kycRequired";
                        "type": "bool";
                    },
                    {
                        "name": "proceedsRecipientAccepted";
                        "docs": [
                            "False after the recipient changed: the new one must accept again."
                        ];
                        "type": "bool";
                    }
                ];
            };
        },
        {
            "name": "poolState";
            "docs": [
                "Lifecycle of a pool. Moves forward only. DESIGN 6.2."
            ];
            "type": {
                "kind": "enum";
                "variants": [
                    {
                        "name": "draft";
                    },
                    {
                        "name": "active";
                    },
                    {
                        "name": "matured";
                    },
                    {
                        "name": "closed";
                    }
                ];
            };
        },
        {
            "name": "poolStateChanged";
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "pool";
                        "type": "pubkey";
                    },
                    {
                        "name": "state";
                        "type": "u8";
                    }
                ];
            };
        },
        {
            "name": "position";
            "docs": [
                "A holder's entitlement in one pool. Seeds: [\"position\", pool, owner]. DESIGN 5.6.",
                "",
                "This is the ledger yield is paid from. `units_wallet` mirrors the owner's",
                "token account balance, which only this program can change (DESIGN 3.2)."
            ];
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "pool";
                        "type": "pubkey";
                    },
                    {
                        "name": "owner";
                        "type": "pubkey";
                    },
                    {
                        "name": "unitsWallet";
                        "docs": [
                            "Units in the owner's token account."
                        ];
                        "type": "u64";
                    },
                    {
                        "name": "unitsListed";
                        "docs": [
                            "Owner's units in open sell orders, held in the pool's unit vault."
                        ];
                        "type": "u64";
                    },
                    {
                        "name": "unitsInventory";
                        "docs": [
                            "Unsold units. Non-zero only for the pool issuer."
                        ];
                        "type": "u64";
                    },
                    {
                        "name": "indexSnapshot";
                        "docs": [
                            "`pool.yield_index` when this position was last settled."
                        ];
                        "type": "u128";
                    },
                    {
                        "name": "accruedScaled";
                        "docs": [
                            "Unclaimed yield, scaled by YIELD_SCALE."
                        ];
                        "type": "u128";
                    },
                    {
                        "name": "nextOrderId";
                        "docs": [
                            "Next order id for this owner in this pool. Never reused."
                        ];
                        "type": "u64";
                    },
                    {
                        "name": "openOrders";
                        "type": "u16";
                    },
                    {
                        "name": "bump";
                        "type": "u8";
                    },
                    {
                        "name": "rentPayer";
                        "docs": [
                            "Who paid this account's rent; refunded by `close_position`."
                        ];
                        "type": "pubkey";
                    },
                    {
                        "name": "primaryPaid";
                        "docs": [
                            "Spare space for future fields without a migration.",
                            "What this wallet paid in the primary sale and has not had refunded.",
                            "The refund amount if the pool fails to fill. DESIGN 6.3a."
                        ];
                        "type": "u64";
                    },
                    {
                        "name": "reserved";
                        "type": {
                            "array": [
                                "u8",
                                56
                            ];
                        };
                    }
                ];
            };
        },
        {
            "name": "positionClosed";
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "pool";
                        "type": "pubkey";
                    },
                    {
                        "name": "owner";
                        "type": "pubkey";
                    }
                ];
            };
        },
        {
            "name": "positionOpened";
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "pool";
                        "type": "pubkey";
                    },
                    {
                        "name": "owner";
                        "type": "pubkey";
                    }
                ];
            };
        },
        {
            "name": "primaryPurchase";
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "pool";
                        "type": "pubkey";
                    },
                    {
                        "name": "phase";
                        "type": "pubkey";
                    },
                    {
                        "name": "buyer";
                        "type": "pubkey";
                    },
                    {
                        "name": "units";
                        "type": "u64";
                    },
                    {
                        "name": "price";
                        "type": "u64";
                    },
                    {
                        "name": "totalPaid";
                        "type": "u64";
                    }
                ];
            };
        },
        {
            "name": "proceedsRecipientAccepted";
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "pool";
                        "type": "pubkey";
                    },
                    {
                        "name": "proceedsRecipient";
                        "type": "pubkey";
                    }
                ];
            };
        },
        {
            "name": "proceedsReleased";
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "pool";
                        "type": "pubkey";
                    },
                    {
                        "name": "toProceedsRecipient";
                        "type": "u64";
                    },
                    {
                        "name": "originationFee";
                        "type": "u64";
                    }
                ];
            };
        },
        {
            "name": "provenanceAmended";
            "docs": [
                "Emitted for the first certificate (version 1) and for every amendment."
            ];
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "pool";
                        "type": "pubkey";
                    },
                    {
                        "name": "version";
                        "type": "u32";
                    },
                    {
                        "name": "certificateHash";
                        "type": {
                            "array": [
                                "u8",
                                32
                            ];
                        };
                    },
                    {
                        "name": "agreementHash";
                        "type": {
                            "array": [
                                "u8",
                                32
                            ];
                        };
                    },
                    {
                        "name": "issuedBy";
                        "type": "pubkey";
                    }
                ];
            };
        },
        {
            "name": "provenanceArgs";
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "certificateHash";
                        "docs": [
                            "SHA-256 of the Proof of Authenticity certificate file."
                        ];
                        "type": {
                            "array": [
                                "u8",
                                32
                            ];
                        };
                    },
                    {
                        "name": "certificateUri";
                        "type": "string";
                    },
                    {
                        "name": "agreementHash";
                        "docs": [
                            "SHA-256 of the financing agreement file. All zeros if there is none."
                        ];
                        "type": {
                            "array": [
                                "u8",
                                32
                            ];
                        };
                    },
                    {
                        "name": "agreementUri";
                        "type": "string";
                    },
                    {
                        "name": "note";
                        "docs": [
                            "Why the certificate was issued or reissued, e.g. \"operator replaced\".",
                            "May be empty for the first certificate; required for an amendment."
                        ];
                        "type": "string";
                    }
                ];
            };
        },
        {
            "name": "provenanceRecord";
            "docs": [
                "One issued version of a pool's Proof of Authenticity.",
                "Seeds: [\"provenance\", pool, version]. Append-only: no instruction edits or",
                "closes a record. DESIGN 5.10, 7.3."
            ];
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "pool";
                        "type": "pubkey";
                    },
                    {
                        "name": "version";
                        "type": "u32";
                    },
                    {
                        "name": "certificateHash";
                        "docs": [
                            "SHA-256 of the certificate file."
                        ];
                        "type": {
                            "array": [
                                "u8",
                                32
                            ];
                        };
                    },
                    {
                        "name": "certificateUri";
                        "type": "string";
                    },
                    {
                        "name": "agreementHash";
                        "docs": [
                            "SHA-256 of the financing agreement file. All zeros if there is none."
                        ];
                        "type": {
                            "array": [
                                "u8",
                                32
                            ];
                        };
                    },
                    {
                        "name": "agreementUri";
                        "type": "string";
                    },
                    {
                        "name": "issuedAt";
                        "type": "i64";
                    },
                    {
                        "name": "issuedBy";
                        "type": "pubkey";
                    },
                    {
                        "name": "note";
                        "type": "string";
                    },
                    {
                        "name": "bump";
                        "type": "u8";
                    }
                ];
            };
        },
        {
            "name": "rolesUpdated";
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "operator";
                        "type": "pubkey";
                    },
                    {
                        "name": "pauser";
                        "type": "pubkey";
                    },
                    {
                        "name": "kycAuthority";
                        "type": "pubkey";
                    }
                ];
            };
        },
        {
            "name": "salePhase";
            "docs": [
                "One primary-sale window for a pool. Seeds: [\"phase\", pool, index]. DESIGN 5.4."
            ];
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "pool";
                        "type": "pubkey";
                    },
                    {
                        "name": "index";
                        "type": "u16";
                    },
                    {
                        "name": "startTs";
                        "type": "i64";
                    },
                    {
                        "name": "endTs";
                        "type": "i64";
                    },
                    {
                        "name": "price";
                        "docs": [
                            "Payment base units per unit."
                        ];
                        "type": "u64";
                    },
                    {
                        "name": "phaseCap";
                        "docs": [
                            "Most units this phase may sell."
                        ];
                        "type": "u64";
                    },
                    {
                        "name": "sold";
                        "type": "u64";
                    },
                    {
                        "name": "perWalletCap";
                        "docs": [
                            "Most units one wallet may buy in this phase. For an allowlisted phase",
                            "the cap in the wallet's merkle leaf is used instead."
                        ];
                        "type": "u64";
                    },
                    {
                        "name": "merkleRoot";
                        "docs": [
                            "All zeros = public phase. Otherwise the root of the allowlist tree."
                        ];
                        "type": {
                            "array": [
                                "u8",
                                32
                            ];
                        };
                    },
                    {
                        "name": "closed";
                        "type": "bool";
                    },
                    {
                        "name": "bump";
                        "type": "u8";
                    }
                ];
            };
        },
        {
            "name": "saleRefunded";
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "pool";
                        "type": "pubkey";
                    },
                    {
                        "name": "owner";
                        "type": "pubkey";
                    },
                    {
                        "name": "units";
                        "type": "u64";
                    },
                    {
                        "name": "amount";
                        "type": "u64";
                    }
                ];
            };
        },
        {
            "name": "setPoolRolesParams";
            "docs": [
                "`None` leaves a field unchanged."
            ];
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "distributor";
                        "type": {
                            "option": "pubkey";
                        };
                    },
                    {
                        "name": "proceedsRecipient";
                        "type": {
                            "option": "pubkey";
                        };
                    },
                    {
                        "name": "kycRequired";
                        "type": {
                            "option": "bool";
                        };
                    }
                ];
            };
        },
        {
            "name": "setRolesParams";
            "docs": [
                "`None` leaves a role unchanged."
            ];
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "operator";
                        "type": {
                            "option": "pubkey";
                        };
                    },
                    {
                        "name": "pauser";
                        "type": {
                            "option": "pubkey";
                        };
                    },
                    {
                        "name": "kycAuthority";
                        "type": {
                            "option": "pubkey";
                        };
                    }
                ];
            };
        },
        {
            "name": "updateConfigParams";
            "docs": [
                "`None` leaves a field unchanged."
            ];
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "feeRecipient";
                        "type": {
                            "option": "pubkey";
                        };
                    },
                    {
                        "name": "feeBps";
                        "type": {
                            "option": "u16";
                        };
                    },
                    {
                        "name": "maxFeeBps";
                        "type": {
                            "option": "u16";
                        };
                    },
                    {
                        "name": "cpiGuardEnabled";
                        "type": {
                            "option": "bool";
                        };
                    },
                    {
                        "name": "maxOrderDuration";
                        "type": {
                            "option": "i64";
                        };
                    },
                    {
                        "name": "maxOpenOrdersPerPosition";
                        "type": {
                            "option": "u16";
                        };
                    },
                    {
                        "name": "maxOriginationFeeBps";
                        "docs": [
                            "Ceilings for new pools' fees. May move either way: a pool's fees are",
                            "fixed when it is created, so a change never touches existing holders."
                        ];
                        "type": {
                            "option": "u16";
                        };
                    },
                    {
                        "name": "maxProcessingFeeBps";
                        "type": {
                            "option": "u16";
                        };
                    },
                    {
                        "name": "maxFillWindow";
                        "docs": [
                            "Seconds; binds pools created afterwards."
                        ];
                        "type": {
                            "option": "i64";
                        };
                    }
                ];
            };
        },
        {
            "name": "updatePoolMetadataArgs";
            "docs": [
                "`None` leaves a field unchanged."
            ];
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "name";
                        "type": {
                            "option": "string";
                        };
                    },
                    {
                        "name": "symbol";
                        "type": {
                            "option": "string";
                        };
                    },
                    {
                        "name": "uri";
                        "docs": [
                            "New metadata JSON. Used after `amend_provenance` so the NFT links the",
                            "current certificate."
                        ];
                        "type": {
                            "option": "string";
                        };
                    }
                ];
            };
        },
        {
            "name": "yieldClaimed";
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "pool";
                        "type": "pubkey";
                    },
                    {
                        "name": "owner";
                        "type": "pubkey";
                    },
                    {
                        "name": "amount";
                        "type": "u64";
                    },
                    {
                        "name": "paidBy";
                        "type": "pubkey";
                    }
                ];
            };
        },
        {
            "name": "yieldDeposited";
            "type": {
                "kind": "struct";
                "fields": [
                    {
                        "name": "pool";
                        "type": "pubkey";
                    },
                    {
                        "name": "distributor";
                        "type": "pubkey";
                    },
                    {
                        "name": "amount";
                        "docs": [
                            "Gross amount the distributor paid in."
                        ];
                        "type": "u64";
                    },
                    {
                        "name": "processingFee";
                        "docs": [
                            "DualMint's processing fee taken from it; holders share the rest."
                        ];
                        "type": "u64";
                    },
                    {
                        "name": "yieldIndex";
                        "type": "u128";
                    },
                    {
                        "name": "yieldDepositedTotal";
                        "type": "u64";
                    }
                ];
            };
        }
    ];
    "constants": [
        {
            "name": "bidVaultSeed";
            "type": "bytes";
            "value": "[98, 105, 100, 95, 118, 97, 117, 108, 116]";
        },
        {
            "name": "configSeed";
            "type": "bytes";
            "value": "[99, 111, 110, 102, 105, 103]";
        },
        {
            "name": "kycSeed";
            "type": "bytes";
            "value": "[107, 121, 99]";
        },
        {
            "name": "mintSeed";
            "type": "bytes";
            "value": "[109, 105, 110, 116]";
        },
        {
            "name": "orderSeed";
            "type": "bytes";
            "value": "[111, 114, 100, 101, 114]";
        },
        {
            "name": "ownerAllowSeed";
            "type": "bytes";
            "value": "[111, 119, 110, 101, 114, 95, 97, 108, 108, 111, 119]";
        },
        {
            "name": "paymentMintSeed";
            "type": "bytes";
            "value": "[112, 97, 121, 109, 101, 110, 116, 95, 109, 105, 110, 116]";
        },
        {
            "name": "phaseSeed";
            "type": "bytes";
            "value": "[112, 104, 97, 115, 101]";
        },
        {
            "name": "poolSeed";
            "type": "bytes";
            "value": "[112, 111, 111, 108]";
        },
        {
            "name": "positionSeed";
            "type": "bytes";
            "value": "[112, 111, 115, 105, 116, 105, 111, 110]";
        },
        {
            "name": "provenanceSeed";
            "type": "bytes";
            "value": "[112, 114, 111, 118, 101, 110, 97, 110, 99, 101]";
        },
        {
            "name": "receiptSeed";
            "type": "bytes";
            "value": "[114, 101, 99, 101, 105, 112, 116]";
        },
        {
            "name": "unitVaultSeed";
            "type": "bytes";
            "value": "[117, 110, 105, 116, 95, 118, 97, 117, 108, 116]";
        },
        {
            "name": "yieldVaultSeed";
            "type": "bytes";
            "value": "[121, 105, 101, 108, 100, 95, 118, 97, 117, 108, 116]";
        }
    ];
};
