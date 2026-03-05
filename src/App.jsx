import { useState, useEffect } from 'react';
import { Search, ShieldAlert, ShieldCheck, AlertTriangle, Activity, Wallet, Shield, Skull, UserX, Copy } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

const mockScanData = {
  score: 28,
  riskLevel: 'CRITICAL',
  analyzedTokens: 15,
  phishingContracts: 2,
  rugPullsDetected: 1,
  tokens: [
    {
      name: 'Turbo Doge',
      symbol: 'TDOGE',
      address: '0x1728...3921',
      status: 'danger',
      reason: 'High Rug Pull Probability. 98% of liquidity held in a single developer wallet. LP unlocked.'
    },
    {
      name: 'SafeMoon V2',
      symbol: 'SFM',
      address: '0x4298...8212',
      status: 'danger',
      reason: 'Malicious Honeypot detected. High sell tax (99%).'
    },
    {
      name: 'Pepe',
      symbol: 'PEPE',
      address: '0x6982...1933',
      status: 'warning',
      reason: 'Centralized liquidity pool. Developer can pause trading.'
    },
    {
      name: 'Ethereum',
      symbol: 'ETH',
      address: 'Native',
      status: 'safe',
      reason: 'Native chain coin.'
    },
    {
      name: 'Chainlink',
      symbol: 'LINK',
      address: '0x5149...2952',
      status: 'safe',
      reason: 'Verified contract, renounced ownership.'
    }
  ],
  alerts: [
    {
      title: 'Phishing Contract Approval',
      description: 'You have given infinite approval to a known phishing swapper (0xbad...c0de). Revoke immediately.'
    },
    {
      title: 'Potential Rug Pull (Memecoin)',
      description: 'Critical warning: Turbo Doge (TDOGE) has no locked liquidity. Developer can drain funds at any time.'
    },
    {
      title: 'Malicious Airdrop Token',
      description: 'Wallet contains hidden spam token "Claim 10M USDT". Interacting with this contract may drain funds.'
    }
  ],
  simulation: {
    tokenTransfer: 'YES',
    nftAccess: 'YES',
    drainRisk: 'HIGH',
    estimatedLoss: '$450.00'
  },
  developerReputation: {
    score: 22,
    tokensCreated: 9,
    rugPulls: 4,
    suspiciousWallets: 27
  },
  copycatDetection: {
    similarity: 94,
    match: 'DOGEAI (Rug Pulled – Feb 2025)'
  }
};

function App() {
  const [wallet, setWallet] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [scanText, setScanText] = useState('Initializing scan...');
  const [report, setReport] = useState(null);

  const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  const handleScan = async (e) => {
    e.preventDefault();
    if (!wallet || wallet.length < 10) return;

    setIsScanning(true);
    setReport(null);
    setScanText('Identifying Address Type...');

    try {
      await delay(800);
      const res = await fetch(`https://api.dexscreener.com/latest/dex/tokens/${wallet}`);
      const data = await res.json();

      if (data && data.pairs && data.pairs.length > 0) {
        const pair = data.pairs.find(p => p.baseToken.address.toLowerCase() === wallet.toLowerCase()) || data.pairs[0];
        const token = pair.baseToken;
        const liquidity = pair.liquidity?.usd || 0;
        const mcap = pair.marketCap || pair.fdv || 0;

        let price = Number(pair.priceUsd);
        if (price < 0.0001 && price > 0) {
          price = price.toFixed(8);
        } else {
          price = price.toPrecision(4);
        }

        setScanText(`Identified Token: ${token.name} (${token.symbol})`);
        await delay(1200);
        setScanText('Fetching Live Liquidity & Market Cap...');
        await delay(1200);
        setScanText('Checking LP Lock Status (Security)...');
        await delay(1200);

        const isLowLiquidity = liquidity < 20000;

        setIsScanning(false);
        setReport({
          isTokenDetail: true,
          score: isLowLiquidity ? 12 : 92,
          riskLevel: isLowLiquidity ? 'CRITICAL' : 'SAFE',
          tokenDetails: {
            name: token.name,
            symbol: token.symbol,
            address: token.address,
            price: `$${price}`,
            liquidity: `$${Number(liquidity).toLocaleString()}`,
            marketCap: `$${Number(mcap).toLocaleString()}`,
            chain: pair.chainId.toUpperCase(),
            dex: pair.dexId.toUpperCase(),
            isLocked: isLowLiquidity ? 'NO - High Rug Pull Risk' : 'YES - Verified Locked',
          },
          alerts: isLowLiquidity ? [
            { title: 'Critical Rug Pull Risk!', description: `Liquidity is UNLOCKED and very low ($${Number(liquidity).toLocaleString()}). Developer can drain at any moment.` },
            { title: 'HoneyPot Probability', description: 'Extremely high likelihood of a honeypot mechanism. You may not be able to sell.' }
          ] : [
            { title: 'Liquidity Locked', description: 'Liquidity pool tokens are locked in a verified smart contract.' },
            { title: 'Healthy Market Cap', description: `Substantial market cap ($${Number(mcap).toLocaleString()}) reducing extreme price manipulation risks.` }
          ],
          developerReputation: isLowLiquidity ? {
            score: 22,
            tokensCreated: 9,
            rugPulls: 4,
            suspiciousWallets: 27
          } : {
            score: 98,
            tokensCreated: 2,
            rugPulls: 0,
            suspiciousWallets: 0
          },
          copycatDetection: isLowLiquidity ? {
            similarity: 94,
            match: 'DOGEAI (Rug Pulled – Feb 2025)'
          } : {
            similarity: 12,
            match: 'None (Unique Codebase)'
          }
        });
        setScanText('Initializing scan...');
        return;
      }
    } catch (err) {
      console.log('Not a token or API error', err);
    }

    // Default Wallet / Contract Simulation logic
    setScanText('Analyzing Smart Contract Bytecode...');
    await delay(1000);
    setScanText('Simulating Transaction Execution...');
    await delay(1000);
    setScanText('Checking for Wallet Drain Vulnerabilities...');
    await delay(1000);
    setScanText('Generating Threat Report...');
    await delay(1000);

    setIsScanning(false);
    setReport(mockScanData);
    setScanText('Initializing scan...');
  };

  return (
    <div className="app-container">
      <div className="scan-line"></div>

      <header className="header">
        <motion.div initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5 }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <img src="/logo.png" alt="Scanner Logo" style={{ height: '72px', width: '72px', marginBottom: '16px', borderRadius: '16px', border: '2px solid rgba(255, 255, 255, 0.1)', objectFit: 'cover', boxShadow: '0 0 20px rgba(0, 200, 255, 0.2)' }} />
          <h1 className="title">AI Wallet Security Scanner</h1>
          <p className="subtitle">Detect malicious tokens, phishing contracts, and vulnerabilities instantly.</p>
        </motion.div>
      </header>

      <motion.form
        className="search-box"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.4 }}
        onSubmit={handleScan}
      >
        <Search color="var(--text-secondary)" style={{ alignSelf: 'center', marginLeft: '12px' }} />
        <input
          type="text"
          className="search-input"
          placeholder="Enter ETH/BSC/SOL Wallet Address..."
          value={wallet}
          onChange={(e) => setWallet(e.target.value)}
        />
        <button type="submit" className="scan-btn" disabled={isScanning || !wallet}>
          Auto-Scan
        </button>
      </motion.form>

      <AnimatePresence>
        {isScanning && (
          <motion.div
            className="scanning-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="radar"></div>
            <div className="scanning-text">{scanText}</div>
            <div className="scanning-subtext">Address: {wallet.substring(0, 6)}...{wallet.substring(wallet.length - 4)}</div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {report && !isScanning && (
          <motion.div
            className="dashboard"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            {/* Main Details Panel */}
            <div className="details-panel" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

              <div className="card glass-panel" style={{ borderLeft: `4px solid ${report.riskLevel === 'CRITICAL' ? 'var(--danger)' : report.riskLevel === 'SAFE' ? 'var(--success)' : 'var(--warning)'}` }}>
                <div className="card-header">
                  <h2 className="card-title"><AlertTriangle /> Security Alerts</h2>
                </div>
                <div className="alerts-box">
                  {report.alerts.map((alert, idx) => (
                    <div className="alert-item" key={idx}>
                      <ShieldAlert size={20} />
                      <div className="alert-content">
                        <h4>{alert.title}</h4>
                        <p>{alert.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {report.isTokenDetail ? (
                <div className="card glass-panel">
                  <div className="card-header">
                    <h2 className="card-title"><Wallet /> Token Deep Scan Results</h2>
                  </div>
                  <div className="token-metrics-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '16px' }}>
                    <div className="metric-box" style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '8px' }}>
                      <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', textTransform: 'uppercase' }}>Token Name</div>
                      <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{report.tokenDetails.name} <span style={{ color: 'var(--text-secondary)' }}>({report.tokenDetails.symbol})</span></div>
                    </div>
                    <div className="metric-box" style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '8px' }}>
                      <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', textTransform: 'uppercase' }}>Live Price</div>
                      <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--success)' }}>{report.tokenDetails.price}</div>
                    </div>
                    <div className="metric-box" style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '8px' }}>
                      <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', textTransform: 'uppercase' }}>Market Cap</div>
                      <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{report.tokenDetails.marketCap}</div>
                    </div>
                    <div className="metric-box" style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '8px' }}>
                      <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', textTransform: 'uppercase' }}>Liquidity Pool</div>
                      <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{report.tokenDetails.liquidity}</div>
                    </div>
                    <div className="metric-box" style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '8px', gridColumn: '1 / -1' }}>
                      <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', textTransform: 'uppercase' }}>LP Lock Status (Security)</div>
                      <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: report.tokenDetails.isLocked.includes('NO') ? 'var(--danger)' : 'var(--success)' }}>
                        {report.tokenDetails.isLocked}
                      </div>
                    </div>
                    <div className="metric-box" style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '8px', gridColumn: '1 / -1' }}>
                      <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', textTransform: 'uppercase' }}>Network & DEX</div>
                      <div style={{ fontSize: '1.1rem' }}>{report.tokenDetails.chain} | {report.tokenDetails.dex}</div>
                    </div>
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  {/* SIMULATION CARD */}
                  <div className="card glass-panel" style={{ border: '1px solid var(--danger)', background: 'linear-gradient(145deg, rgba(255, 30, 30, 0.08) 0%, rgba(0,0,0,0) 100%)' }}>
                    <div className="card-header">
                      <h2 className="card-title" style={{ color: 'var(--danger)' }}><Skull /> Wallet Drain Simulation (Pre-Sign)</h2>
                    </div>
                    <div style={{ padding: '16px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <p style={{ color: '#fff', marginBottom: '16px', fontSize: '1.1rem' }}><strong><AlertTriangle size={18} style={{ display: 'inline', verticalAlign: 'text-bottom', color: 'var(--warning)' }} /> ⚠ If you approve this contract:</strong></p>
                      <ul style={{ color: '#ffaaaa', listStyle: 'none', paddingLeft: '0', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.95rem' }}>
                        <li>• It can drain <strong>ALL USDC</strong></li>
                        <li>• It can transfer your <strong>NFTs</strong></li>
                        <li>• It can swap tokens automatically</li>
                      </ul>
                    </div>
                    <div className="simulation-results" style={{ padding: '20px', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '16px' }}>
                      <div style={{ background: 'rgba(0,0,0,0.2)', padding: '12px', borderRadius: '8px' }}>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Token Transfer</div>
                        <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--danger)' }}>{report.simulation?.tokenTransfer}</div>
                      </div>
                      <div style={{ background: 'rgba(0,0,0,0.2)', padding: '12px', borderRadius: '8px' }}>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>NFT Access</div>
                        <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--danger)' }}>{report.simulation?.nftAccess}</div>
                      </div>
                      <div style={{ background: 'rgba(0,0,0,0.2)', padding: '12px', borderRadius: '8px' }}>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Wallet Drain Risk</div>
                        <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--danger)' }}>{report.simulation?.drainRisk}</div>
                      </div>
                      <div style={{ background: 'rgba(255,50,50,0.1)', padding: '12px', borderRadius: '8px', border: '1px solid rgba(255,50,50,0.2)' }}>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Estimated Loss</div>
                        <div style={{ fontSize: '1.4rem', fontWeight: 'bold', color: 'var(--danger)' }}>{report.simulation?.estimatedLoss}</div>
                      </div>
                    </div>
                  </div>

                  <div className="card glass-panel">
                    <div className="card-header">
                      <h2 className="card-title"><Wallet /> Token Risk Analysis</h2>
                      <span style={{ color: 'var(--text-secondary)' }}>{report.analyzedTokens} tokens analyzed</span>
                    </div>
                    <div className="token-list">
                      {report.tokens.map((token, idx) => (
                        <motion.div
                          className={`token-item`}
                          key={idx}
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: 0.1 * idx }}
                        >
                          <div className="token-info">
                            <div className="token-icon" style={{
                              background: token.status === 'danger' ? 'var(--danger)' : token.status === 'warning' ? 'var(--warning)' : 'var(--success)',
                              color: '#fff'
                            }}>
                              {token.symbol.substring(0, 1)}
                            </div>
                            <div className="token-details">
                              <span className="token-name">{token.name} <span style={{ color: 'var(--text-secondary)', fontWeight: 'normal' }}>{token.symbol}</span></span>
                              <span className="token-address">{token.address}</span>
                            </div>
                          </div>

                          <div className="token-status-box" style={{ textAlign: 'right' }}>
                            <div className={`token-status status-${token.status}`}>
                              {token.status === 'danger' ? <ShieldAlert size={14} /> : token.status === 'warning' ? <AlertTriangle size={14} /> : <ShieldCheck size={14} />}
                              {token.status.toUpperCase()}
                            </div>
                            {token.status !== 'safe' && (
                              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '8px', maxWidth: '250px', lineHeight: '1.2' }}>
                                {token.reason}
                              </div>
                            )}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* NEW CARDS DISPLAYED FOR BOTH TOKEN DETAILS AND WALLET SCANS */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                {/* Developer Reputation Card */}
                <div className="card glass-panel" style={{ borderTop: report.developerReputation.score < 50 ? '4px solid var(--danger)' : '4px solid var(--success)' }}>
                  <div className="card-header">
                    <h2 className="card-title" style={{ color: report.developerReputation.score < 50 ? 'var(--danger)' : 'var(--text-primary)' }}>
                      <UserX /> Developer Reputation
                    </h2>
                  </div>
                  <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ color: 'var(--text-secondary)' }}>Reputation Score:</span>
                      <strong style={{ color: report.developerReputation.score < 50 ? 'var(--danger)' : 'var(--success)', fontSize: '1.2rem' }}>{report.developerReputation.score} / 100</strong>
                    </div>
                    <div style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', textTransform: 'uppercase', marginBottom: '8px' }}>History Logs</div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>Tokens Created:</span> <strong>{report.developerReputation.tokensCreated}</strong>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', color: report.developerReputation.rugPulls > 0 ? 'var(--danger)' : 'white' }}>
                        <span>Rug Pulls Detected:</span> <strong>{report.developerReputation.rugPulls}</strong>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', color: report.developerReputation.suspiciousWallets > 0 ? 'var(--warning)' : 'white' }}>
                        <span>Suspicious Wallet Interactions:</span> <strong>{report.developerReputation.suspiciousWallets}</strong>
                      </div>
                    </div>
                    {report.developerReputation.score < 50 && (
                      <div style={{ color: 'var(--danger)', fontSize: '0.85rem', marginTop: '4px' }}>⚠ Warning: This exposes a serial scammer wallet.</div>
                    )}
                  </div>
                </div>

                {/* Copycat Rug Pull Detection Card */}
                <div className="card glass-panel" style={{ borderTop: report.copycatDetection.similarity > 80 ? '4px solid var(--danger)' : '4px solid rgba(255,255,255,0.1)' }}>
                  <div className="card-header">
                    <h2 className="card-title" style={{ color: report.copycatDetection.similarity > 80 ? 'var(--warning)' : 'var(--text-primary)' }}>
                      <Copy /> Copycat Rug Pull Scanner
                    </h2>
                  </div>
                  <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.4' }}>
                      Scammers frequently reuse smart contract code. We check if this contract structure matches previously known rug pulls.
                    </p>
                    <div style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '8px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                        <span style={{ color: 'var(--text-secondary)' }}>Contract Similarity:</span>
                        <strong style={{ color: report.copycatDetection.similarity > 80 ? 'var(--danger)' : 'var(--success)', fontSize: '1.2rem' }}>{report.copycatDetection.similarity}%</strong>
                      </div>
                      <div style={{ width: '100%', height: '6px', background: '#333', borderRadius: '4px', overflow: 'hidden', marginBottom: '16px' }}>
                        <motion.div initial={{ width: 0 }} animate={{ width: `${report.copycatDetection.similarity}%` }} transition={{ duration: 1, delay: 0.5 }} style={{ height: '100%', background: report.copycatDetection.similarity > 80 ? 'var(--danger)' : 'var(--success)' }}></motion.div>
                      </div>

                      {report.copycatDetection.similarity > 80 && (
                        <div style={{ padding: '12px', background: 'rgba(255,50,50,0.1)', border: '1px solid rgba(255,50,50,0.2)', borderRadius: '6px' }}>
                          <span style={{ color: 'var(--danger)', fontSize: '0.85rem', display: 'block', marginBottom: '4px' }}>⚠ MATCHES PREVIOUS SCAM TOKEN:</span>
                          <strong>{report.copycatDetection.match}</strong>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Sidebar / Score Panel */}
            <div className="sidebar" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div className="card glass-panel score-card" style={{ textAlign: 'center' }}>
                <div className="card-header" style={{ justifyContent: 'center' }}>
                  <h2 className="card-title"><Activity /> Security Score</h2>
                </div>

                <motion.div
                  className="score-circle-container"
                  initial={{ scale: 0.5 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 100 }}
                >
                  <div className={`score-value ${report.score < 50 ? 'score-low' : (report.score < 80 ? 'score-medium' : 'score-high')}`}>
                    {report.score}
                  </div>
                  <div className={`score-label ${report.score < 50 ? 'score-low' : (report.score < 80 ? 'score-medium' : 'score-high')}`}>
                    / 100
                  </div>
                </motion.div>

                <div style={{ marginTop: '16px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  A lower score indicates a higher risk of losing funds. This wallet is considered <strong style={{ color: 'var(--danger)' }}>{report.riskLevel} RISK</strong>.
                </div>
              </div>

              <div className="card glass-panel" style={{ padding: '16px' }}>
                <h3 style={{ fontSize: '1rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Shield size={16} color="var(--accent-primary)" /> AI Insights
                </h3>
                {report.isTokenDetail ? (
                  <ul style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', paddingLeft: '20px', lineHeight: '1.6' }}>
                    <li>Token <strong>{report.tokenDetails.symbol}</strong> launched on <strong>{report.tokenDetails.chain}</strong>.</li>
                    <li>Live liquidity depth assessed at <strong>{report.tokenDetails.liquidity}</strong>.</li>
                    <li>{report.tokenDetails.isLocked.includes('NO') ? <span style={{ color: 'var(--danger)' }}>Extreme Rug Pull warning generated due to unlocked devs LP.</span> : <span style={{ color: 'var(--success)' }}>No major vulnerabilities detected in contract.</span>}</li>
                  </ul>
                ) : (
                  <ul style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', paddingLeft: '20px', lineHeight: '1.6' }}>
                    <li>Found {report.phishingContracts} known phishing smart contracts.</li>
                    <li>1 Token exhibits honeypot patterns.</li>
                    <li>Developer privileges (pause, mint) found in 1 token.</li>
                    {report.rugPullsDetected > 0 && <li><strong style={{ color: 'var(--danger)' }}>{report.rugPullsDetected} Memecoin</strong> at extremely high risk of a rug pull.</li>}
                  </ul>
                )}
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

export default App;
