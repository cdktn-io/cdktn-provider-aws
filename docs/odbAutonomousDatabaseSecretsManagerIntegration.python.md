# `odbAutonomousDatabaseSecretsManagerIntegration` Submodule <a name="`odbAutonomousDatabaseSecretsManagerIntegration` Submodule" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### OdbAutonomousDatabaseSecretsManagerIntegration <a name="OdbAutonomousDatabaseSecretsManagerIntegration" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/odb_autonomous_database_secrets_manager_integration | aws_odb_autonomous_database_secrets_manager_integration}.

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.Initializer"></a>

```python
from cdktn_provider_aws import odb_autonomous_database_secrets_manager_integration

odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  region: str = None,
  timeouts: OdbAutonomousDatabaseSecretsManagerIntegrationTimeouts = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.Initializer.parameter.region">region</a></code> | <code>str</code> | Region where this resource will be [managed](https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints). Defaults to the Region set in the [provider configuration](https://registry.terraform.io/providers/hashicorp/aws/latest/docs#aws-configuration-reference). |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.Initializer.parameter.timeouts">timeouts</a></code> | <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeouts">OdbAutonomousDatabaseSecretsManagerIntegrationTimeouts</a></code> | timeouts block. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.Initializer.parameter.region"></a>

- *Type:* str

Region where this resource will be [managed](https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints). Defaults to the Region set in the [provider configuration](https://registry.terraform.io/providers/hashicorp/aws/latest/docs#aws-configuration-reference).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/odb_autonomous_database_secrets_manager_integration#region | OdbAutonomousDatabaseSecretsManagerIntegration#region}

---

##### `timeouts`<sup>Optional</sup> <a name="timeouts" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.Initializer.parameter.timeouts"></a>

- *Type:* <a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeouts">OdbAutonomousDatabaseSecretsManagerIntegrationTimeouts</a>

timeouts block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/odb_autonomous_database_secrets_manager_integration#timeouts | OdbAutonomousDatabaseSecretsManagerIntegration#timeouts}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.putTimeouts">put_timeouts</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.resetRegion">reset_region</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.resetTimeouts">reset_timeouts</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.with"></a>

```python
def with(
  mixins: *IMixin
) -> IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_timeouts` <a name="put_timeouts" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.putTimeouts"></a>

```python
def put_timeouts(
  create: str = None,
  delete: str = None
) -> None
```

###### `create`<sup>Optional</sup> <a name="create" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.putTimeouts.parameter.create"></a>

- *Type:* str

A string that can be [parsed as a duration](https://pkg.go.dev/time#ParseDuration) consisting of numbers and unit suffixes, such as "30s" or "2h45m". Valid time units are "s" (seconds), "m" (minutes), "h" (hours).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/odb_autonomous_database_secrets_manager_integration#create | OdbAutonomousDatabaseSecretsManagerIntegration#create}

---

###### `delete`<sup>Optional</sup> <a name="delete" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.putTimeouts.parameter.delete"></a>

- *Type:* str

A string that can be [parsed as a duration](https://pkg.go.dev/time#ParseDuration) consisting of numbers and unit suffixes, such as "30s" or "2h45m". Valid time units are "s" (seconds), "m" (minutes), "h" (hours). Setting a timeout for a Delete operation is only applicable if changes are saved into state before the destroy operation occurs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/odb_autonomous_database_secrets_manager_integration#delete | OdbAutonomousDatabaseSecretsManagerIntegration#delete}

---

##### `reset_region` <a name="reset_region" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.resetRegion"></a>

```python
def reset_region() -> None
```

##### `reset_timeouts` <a name="reset_timeouts" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.resetTimeouts"></a>

```python
def reset_timeouts() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a OdbAutonomousDatabaseSecretsManagerIntegration resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.isConstruct"></a>

```python
from cdktn_provider_aws import odb_autonomous_database_secrets_manager_integration

odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.is_construct(
  x: typing.Any
)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.isTerraformElement"></a>

```python
from cdktn_provider_aws import odb_autonomous_database_secrets_manager_integration

odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.isTerraformResource"></a>

```python
from cdktn_provider_aws import odb_autonomous_database_secrets_manager_integration

odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.generateConfigForImport"></a>

```python
from cdktn_provider_aws import odb_autonomous_database_secrets_manager_integration

odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a OdbAutonomousDatabaseSecretsManagerIntegration resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the OdbAutonomousDatabaseSecretsManagerIntegration to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing OdbAutonomousDatabaseSecretsManagerIntegration that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/odb_autonomous_database_secrets_manager_integration#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the OdbAutonomousDatabaseSecretsManagerIntegration to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.roleArn">role_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.status">status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.statusReason">status_reason</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.timeouts">timeouts</a></code> | <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference">OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.regionInput">region_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.timeoutsInput">timeouts_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeouts">OdbAutonomousDatabaseSecretsManagerIntegrationTimeouts</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.region">region</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `role_arn`<sup>Required</sup> <a name="role_arn" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.roleArn"></a>

```python
role_arn: str
```

- *Type:* str

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.status"></a>

```python
status: str
```

- *Type:* str

---

##### `status_reason`<sup>Required</sup> <a name="status_reason" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.statusReason"></a>

```python
status_reason: str
```

- *Type:* str

---

##### `timeouts`<sup>Required</sup> <a name="timeouts" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.timeouts"></a>

```python
timeouts: OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference
```

- *Type:* <a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference">OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference</a>

---

##### `region_input`<sup>Optional</sup> <a name="region_input" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.regionInput"></a>

```python
region_input: str
```

- *Type:* str

---

##### `timeouts_input`<sup>Optional</sup> <a name="timeouts_input" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.timeoutsInput"></a>

```python
timeouts_input: IResolvable | OdbAutonomousDatabaseSecretsManagerIntegrationTimeouts
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeouts">OdbAutonomousDatabaseSecretsManagerIntegrationTimeouts</a>

---

##### `region`<sup>Required</sup> <a name="region" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.region"></a>

```python
region: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegration.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### OdbAutonomousDatabaseSecretsManagerIntegrationConfig <a name="OdbAutonomousDatabaseSecretsManagerIntegrationConfig" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationConfig.Initializer"></a>

```python
from cdktn_provider_aws import odb_autonomous_database_secrets_manager_integration

odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  region: str = None,
  timeouts: OdbAutonomousDatabaseSecretsManagerIntegrationTimeouts = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationConfig.property.region">region</a></code> | <code>str</code> | Region where this resource will be [managed](https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints). Defaults to the Region set in the [provider configuration](https://registry.terraform.io/providers/hashicorp/aws/latest/docs#aws-configuration-reference). |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationConfig.property.timeouts">timeouts</a></code> | <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeouts">OdbAutonomousDatabaseSecretsManagerIntegrationTimeouts</a></code> | timeouts block. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationConfig.property.region"></a>

```python
region: str
```

- *Type:* str

Region where this resource will be [managed](https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints). Defaults to the Region set in the [provider configuration](https://registry.terraform.io/providers/hashicorp/aws/latest/docs#aws-configuration-reference).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/odb_autonomous_database_secrets_manager_integration#region | OdbAutonomousDatabaseSecretsManagerIntegration#region}

---

##### `timeouts`<sup>Optional</sup> <a name="timeouts" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationConfig.property.timeouts"></a>

```python
timeouts: OdbAutonomousDatabaseSecretsManagerIntegrationTimeouts
```

- *Type:* <a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeouts">OdbAutonomousDatabaseSecretsManagerIntegrationTimeouts</a>

timeouts block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/odb_autonomous_database_secrets_manager_integration#timeouts | OdbAutonomousDatabaseSecretsManagerIntegration#timeouts}

---

### OdbAutonomousDatabaseSecretsManagerIntegrationTimeouts <a name="OdbAutonomousDatabaseSecretsManagerIntegrationTimeouts" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeouts"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeouts.Initializer"></a>

```python
from cdktn_provider_aws import odb_autonomous_database_secrets_manager_integration

odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeouts(
  create: str = None,
  delete: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeouts.property.create">create</a></code> | <code>str</code> | A string that can be [parsed as a duration](https://pkg.go.dev/time#ParseDuration) consisting of numbers and unit suffixes, such as "30s" or "2h45m". Valid time units are "s" (seconds), "m" (minutes), "h" (hours). |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeouts.property.delete">delete</a></code> | <code>str</code> | A string that can be [parsed as a duration](https://pkg.go.dev/time#ParseDuration) consisting of numbers and unit suffixes, such as "30s" or "2h45m". Valid time units are "s" (seconds), "m" (minutes), "h" (hours). Setting a timeout for a Delete operation is only applicable if changes are saved into state before the destroy operation occurs. |

---

##### `create`<sup>Optional</sup> <a name="create" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeouts.property.create"></a>

```python
create: str
```

- *Type:* str

A string that can be [parsed as a duration](https://pkg.go.dev/time#ParseDuration) consisting of numbers and unit suffixes, such as "30s" or "2h45m". Valid time units are "s" (seconds), "m" (minutes), "h" (hours).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/odb_autonomous_database_secrets_manager_integration#create | OdbAutonomousDatabaseSecretsManagerIntegration#create}

---

##### `delete`<sup>Optional</sup> <a name="delete" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeouts.property.delete"></a>

```python
delete: str
```

- *Type:* str

A string that can be [parsed as a duration](https://pkg.go.dev/time#ParseDuration) consisting of numbers and unit suffixes, such as "30s" or "2h45m". Valid time units are "s" (seconds), "m" (minutes), "h" (hours). Setting a timeout for a Delete operation is only applicable if changes are saved into state before the destroy operation occurs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/odb_autonomous_database_secrets_manager_integration#delete | OdbAutonomousDatabaseSecretsManagerIntegration#delete}

---

## Classes <a name="Classes" id="Classes"></a>

### OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference <a name="OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.Initializer"></a>

```python
from cdktn_provider_aws import odb_autonomous_database_secrets_manager_integration

odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.resetCreate">reset_create</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.resetDelete">reset_delete</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_create` <a name="reset_create" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.resetCreate"></a>

```python
def reset_create() -> None
```

##### `reset_delete` <a name="reset_delete" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.resetDelete"></a>

```python
def reset_delete() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.property.createInput">create_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.property.deleteInput">delete_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.property.create">create</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.property.delete">delete</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeouts">OdbAutonomousDatabaseSecretsManagerIntegrationTimeouts</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `create_input`<sup>Optional</sup> <a name="create_input" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.property.createInput"></a>

```python
create_input: str
```

- *Type:* str

---

##### `delete_input`<sup>Optional</sup> <a name="delete_input" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.property.deleteInput"></a>

```python
delete_input: str
```

- *Type:* str

---

##### `create`<sup>Required</sup> <a name="create" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.property.create"></a>

```python
create: str
```

- *Type:* str

---

##### `delete`<sup>Required</sup> <a name="delete" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.property.delete"></a>

```python
delete: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeoutsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | OdbAutonomousDatabaseSecretsManagerIntegrationTimeouts
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.odbAutonomousDatabaseSecretsManagerIntegration.OdbAutonomousDatabaseSecretsManagerIntegrationTimeouts">OdbAutonomousDatabaseSecretsManagerIntegrationTimeouts</a>

---



