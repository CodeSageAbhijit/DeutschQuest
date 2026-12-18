part of 'main.dart';

String learner = '';
String scope(String k) => learner.isEmpty ? k : '$k/$learner';

Future<String> verifier(String password, List<int> salt) async {
  const channel = MethodChannel('quest/identity');
  final hash = await channel.invokeMethod<String>('derive', [
    password,
    base64Encode(salt),
  ]);
  if (hash == null) throw 'Device did not return a password verifier.';
  return hash;
}

class Accounts extends StatefulWidget {
  const Accounts({super.key});
  @override
  State<Accounts> createState() => _Accounts();
}

class _Accounts extends State<Accounts> {
  final user = TextEditingController(),
      pw = TextEditingController(),
      confirm = TextEditingController();
  String error = '';
  bool register = false, working = false;
  @override
  void dispose() {
    user.dispose();
    pw.dispose();
    confirm.dispose();
    super.dispose();
  }

  Future<void> enter([bool guest = false]) async {
    if (working) return;
    final name = guest ? '' : user.text.trim().toLowerCase(), raw = pw.text;
    setState(() {
      working = true;
      error = '';
    });
    try {
      if (!guest) {
        if (!RegExp(r'^[a-z0-9_]{3,24}$').hasMatch(name))
          throw 'Use 3–24 letters, numbers or underscores.';
        if (raw.length < 10 || raw.length > 128)
          throw 'Use a password of 10–128 characters.';
        if (register && raw != confirm.text) throw 'Passwords differ.';
        final id = 'account/$name', stored = await vault.read(key: id);
        if (register && stored != null)
          throw 'Name already registered on this device.';
        final random = math.Random.secure();
        final salt = stored == null
            ? List.generate(16, (_) => random.nextInt(256))
            : base64Decode(stored.split('.').first);
        final hash = await verifier(raw, salt);
        if (register) {
          await vault.write(key: id, value: '${base64Encode(salt)}.$hash');
          await prefs.setBool('accounts', true);
        } else if (stored == null ||
            !listEquals(
              base64Decode(stored.split('.').last),
              base64Decode(hash),
            )) {
          throw 'Incorrect name or password.';
        }
      }
      if (!mounted) return;
      learner = name;
      db = jsonDecode(prefs.getString(scope('profile')) ?? '{}');
      Navigator.of(context)
          .pushReplacement(MaterialPageRoute(builder: (_) => const Quest()));
    } on String catch (e) {
      error = e;
    } on PlatformException catch (e) {
      error = 'Device operation failed (${e.code}). Try again.';
    } catch (e) {
      error = 'Account unavailable (${e.runtimeType}). Try again.';
    } finally {
      if (mounted) setState(() => working = false);
    }
  }

  @override
  Widget build(BuildContext context) => Scaffold(
    body: Stack(
      children: [
        Positioned.fill(
          child: Image.asset(
            'assets/berlin.jpg',
            fit: BoxFit.cover,
            color: Colors.black54,
            colorBlendMode: BlendMode.darken,
          ),
        ),
        SafeArea(
          child: Center(
            child: SingleChildScrollView(
              padding: const EdgeInsets.all(26),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                spacing: 16,
                children: [
                  const Icon(Icons.double_arrow_rounded, size: 52, color: mint),
                  const Text(
                    'DeutschQuest',
                    textAlign: TextAlign.center,
                    style: TextStyle(fontSize: 32, fontWeight: FontWeight.bold),
                  ),
                  const Text(
                    'Device accounts keep progress separate on this phone. Set up WebDAV after login for transfers. No password reset.',
                    textAlign: TextAlign.center,
                  ),
                  for (final pair in [
                    (user, 'Username'),
                    (pw, 'Password · 10+ characters'),
                    if (register) (confirm, 'Repeat password'),
                  ])
                    TextField(
                      controller: pair.$1,
                      enabled: !working,
                      obscureText: pair.$1 != user,
                      autocorrect: false,
                      enableSuggestions: false,
                      decoration: InputDecoration(
                        labelText: pair.$2,
                        border: const OutlineInputBorder(),
                        filled: true,
                        fillColor: const Color(0xe6091421),
                      ),
                    ),
                  if (error.isNotEmpty)
                    Text(error, style: const TextStyle(color: gold)),
                  if (working)
                    const LinearProgressIndicator()
                  else ...[
                    FilledButton(
                      onPressed: () => enter(),
                      child: Text(register ? 'Create account' : 'Log in'),
                    ),
                    TextButton(
                      onPressed: () => setState(() {
                        register = !register;
                        error = '';
                        confirm.clear();
                      }),
                      child: Text(
                        register ? 'Back to login' : 'Sign up on this phone',
                      ),
                    ),
                    OutlinedButton(
                      onPressed: () => enter(true),
                      child: const Text(
                        'Continue as guest · includes v1.1 progress',
                      ),
                    ),
                  ],
                ],
              ),
            ),
          ),
        ),
      ],
    ),
  );
}
