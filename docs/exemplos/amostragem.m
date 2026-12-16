% Processamento de Sinais | 2027 | 3º ano de Eletrônica
% Simulação no GNU Octave. Cada aquisição dura 0,1 s.
% Compare os picos nas duas janelas com as frequências originais.
for fs = [8000, 16000]
  N = fs / 10;
  t = (0:N-1) / fs;
  x = cos(2*pi*1000*t) + 0.5*cos(2*pi*5000*t);
  k = 0:N/2;
  A = abs(fft(x)) / N;
  A(2:N/2) = 2*A(2:N/2);
  figure; plot(k*fs/N, A(k+1)); grid on;
  xlabel('Hz'); ylabel('Amplitude (V)');
  title(sprintf('Amostragem a %d Hz', fs));
end
